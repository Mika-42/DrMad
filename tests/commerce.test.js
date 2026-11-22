import assert from 'node:assert/strict'
import test from 'node:test'
import { createPinia } from 'pinia'
import { useBankStore } from '../src/stores/bank.js'
import { useShopStore } from '../src/stores/shop.js'
import { getOrder, orderBasket, payOrder } from '../src/services/shop.service.js'

const customerNumber = '8901234567890-0000666'
const shopNumber = 'FRSHOP4576901234567'

test('un panier reste propre à son utilisateur et ses quantités sont cumulées', () => {
  const shop = useShopStore(createPinia())
  assert.equal(shop.login({ login: 'drmad', password: 'incorrect' }).status, 401)
  assert.equal(shop.shopUser, null)

  shop.login({ login: 'drmad', password: 'drmad' })
  shop.addItems([{ item: 'prion', amount: 1 }])
  shop.addItems([{ item: 'prion', amount: 2 }])
  shop.logout()
  shop.login({ login: 'client', password: 'client' })
  assert.deepEqual(shop.basket.items, [])
  shop.login({ login: 'drmad', password: 'drmad' })
  assert.deepEqual(shop.basket.items, [{ item: 'prion', amount: 3 }])
  assert.ok(shop.addItems([{ item: 'covid', amount: 2 }, { item: 'staphy', amount: -1 }]).error)
  assert.deepEqual(shop.basket.items, [{ item: 'prion', amount: 3 }])
  shop.clearBasket()
})

test('seul le débit exact vers la boutique finalise une commande en attente', () => {
  const pinia = createPinia()
  const shop = useShopStore(pinia)
  const bank = useBankStore(pinia)
  shop.login({ login: 'drmad', password: 'drmad' })
  shop.addItems([{ item: 'prion', amount: 3 }, { item: 'adeno', amount: 5 }])

  const idUser = shop.shopUser._id
  const { data: { uuid: orderUuid } } = orderBasket({ idUser, basket: shop.basket })
  const order = { idUser, orderUuid }
  const total = getOrder(order).data.total
  assert.equal(total, 49500)
  assert.ok(getOrder({ ...order, idUser: 'client' }).error)

  bank.getAccount(customerNumber)
  const startingBalance = bank.account.amount
  const startingCount = bank.getTransactions().data.length
  assert.ok(bank.createPayment(total, 'inconnu').error)
  assert.equal(bank.account.amount, startingBalance)
  assert.equal(bank.getTransactions().data.length, startingCount)

  assert.ok(payOrder({ ...order, transactionUuid: 'inconnu' }).error)
  const { data: { uuid: withdrawal } } = bank.createWithdraw(total)
  assert.ok(payOrder({ ...order, transactionUuid: withdrawal }).error)
  const { data: { uuid: wrongAmount } } = bank.createPayment(total - 1, shopNumber)
  assert.ok(payOrder({ ...order, transactionUuid: wrongAmount }).error)
  assert.equal(getOrder(order).data.status, 'waiting_payment')

  const { data: { uuid: debitUuid, amount } } = bank.createPayment(total, shopNumber)
  assert.equal(bank.account.amount, amount)
  const debit = bank.getTransactions().data.find(transaction => transaction.uuid === debitUuid)
  bank.getAccount(shopNumber)
  const credit = bank.getTransactions().data.find(transaction => transaction.amount === total)
  assert.notEqual(credit.uuid, debit.uuid)
  assert.deepEqual(credit.date, debit.date)
  assert.ok(Number.isFinite(Date.parse(debit.date.$date)))
  assert.equal(credit.amount, -debit.amount)
  assert.equal(debit.destination, bank.account._id)
  assert.ok(payOrder({ ...order, transactionUuid: credit.uuid }).error)

  assert.equal(payOrder({ ...order, transactionUuid: debitUuid }).data.status, 'finalized')
  assert.ok(shop.cancelOrder(orderUuid).error)
  assert.ok(payOrder({ ...order, transactionUuid: debitUuid }).error)
  const nextOrder = orderBasket({ idUser, basket: shop.basket })
  assert.equal(shop.cancelOrder(nextOrder.data.uuid).data.status, 'cancelled')
  assert.ok(payOrder({ idUser, orderUuid: nextOrder.data.uuid, transactionUuid: debitUuid }).error)
  assert.ok(bank.getAccount('invalide').error)
  assert.equal(bank.account, null)
  assert.deepEqual(bank.transactions, [])
})

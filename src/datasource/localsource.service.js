import bcrypt from 'bcryptjs'
import { bankaccounts, items, shopuser, shopAccountId, transactions } from './data.js'
import { basketTotal, cents, roundMoney } from './pricing.js'
import { cloneData, failure, success } from './response.js'

const findUser = id => shopuser.find(user => user._id === id)
const findAccount = id => bankaccounts.find(account => account._id === id)
const findNumber = number => bankaccounts.find(account => account.number === String(number ?? '').trim())
const findOrder = (user, uuid) => user?.orders?.find(order => order.uuid === uuid)
const missingUser = () => failure('Utilisateur introuvable.', 404)
const missingOrder = () => failure('Commande introuvable.', 404)
const invalidOrderStatus = () => failure('Cette commande n’est plus en attente de paiement.', 409)

export function shopLogin({ login, password }) {
  const user = shopuser.find(entry => entry.login === login && bcrypt.compareSync(password, entry.password))
  if (!user) return failure('Identifiant ou mot de passe incorrect.', 401)
  return success({ _id: user._id, login: user.login, name: user.name })
}

export function getItems() {
  return success(items)
}

export function getBasket({ idUser }) {
  const user = findUser(idUser)
  return user ? success(user.basket ?? { items: [] }) : missingUser()
}

function isValidBasket(basket) {
  if (!Array.isArray(basket?.items)) return false
  const ids = new Set()
  for (const line of basket.items) {
    if (!line || !Number.isSafeInteger(line.amount) || line.amount < 1 || ids.has(line.item)) return false
    if (!items.some(item => item._id === line.item)) return false
    ids.add(line.item)
  }
  return true
}

export function updateBasket({ idUser, basket }) {
  const user = findUser(idUser)
  if (!user) return missingUser()
  if (!isValidBasket(basket)) return failure('Le panier contient des articles ou des quantités invalides.')
  user.basket = cloneData(basket)
  return success(user.basket)
}

export function orderBasket({ idUser, basket }) {
  const user = findUser(idUser)
  if (!user) return missingUser()
  if (!isValidBasket(basket) || !basket.items.length) return failure('Le panier doit contenir des articles valides.')
  const lines = basket.items.map(({ item, amount }) => ({
    item: cloneData(items.find(product => item === product._id)),
    amount,
  }))
  const total = basketTotal(lines)
  if (!Number.isSafeInteger(cents(total))) return failure('Le total du panier est trop élevé.')

  const uuid = crypto.randomUUID()
  user.orders ??= []
  user.orders.push({ items: lines, date: { $date: new Date().toISOString() }, total, status: 'waiting_payment', uuid })
  return success({ uuid })
}

export function getOrder({ idUser, orderUuid }) {
  const order = findOrder(findUser(idUser), orderUuid)
  return order ? success(order) : missingOrder()
}

export function getOrders({ idUser }) {
  const user = findUser(idUser)
  return user ? success(user.orders ?? []) : missingUser()
}

export function cancelOrder({ idUser, orderUuid }) {
  const order = findOrder(findUser(idUser), orderUuid)
  if (!order) return missingOrder()
  if (order.status !== 'waiting_payment') return invalidOrderStatus()
  order.status = 'cancelled'
  return success(order)
}

export function payOrder({ idUser, orderUuid, transactionUuid }) {
  const order = findOrder(findUser(idUser), orderUuid)
  if (!order) return missingOrder()
  if (order.status !== 'waiting_payment') return invalidOrderStatus()

  // Le crédit a son propre UUID. Seul le débit vers le compte boutique constitue le paiement.
  const payment = transactions.find(transaction => transaction.uuid === transactionUuid
    && transaction.amount === -order.total && transaction.destination === shopAccountId)
  if (!payment) return failure('Aucun virement correspondant au montant et au compte de la boutique.')
  order.status = 'finalized'
  return success(order)
}

export function getAccount({ number }) {
  const account = findNumber(number)
  return account ? success(account) : failure('Numéro de compte invalide.', 404)
}

export function getTransactions({ idAccount }) {
  const history = transactions.filter(transaction => transaction.account === idAccount)
  return history.length ? success(history) : failure('Aucune transaction pour ce compte.', 404)
}

function createOperation({ idAccount, amount }, destination) {
  const account = findAccount(idAccount)
  if (!account) return failure('Identifiant de compte invalide.', 404)
  if (!Number.isFinite(amount) || amount <= 0 || !Number.isSafeInteger(cents(amount)) || roundMoney(amount) !== amount) {
    return failure('Saisissez un montant positif avec au plus deux décimales.')
  }

  const destinationIsSource = destination === account
  const balance = cents(account.amount) - (destinationIsSource ? 0 : cents(amount))
  const destinationBalance = destination && cents(destination.amount) + (destinationIsSource ? 0 : cents(amount))
  if (!Number.isSafeInteger(balance) || (destination && !Number.isSafeInteger(destinationBalance))) {
    return failure('Le solde après opération dépasse la précision disponible.')
  }

  const uuid = crypto.randomUUID()
  const date = { $date: new Date().toISOString() }
  const debit = { uuid, account: account._id, amount: -amount, date }
  if (destination) {
    debit.destination = destination._id
    const credit = { uuid: crypto.randomUUID(), account: destination._id, amount, date: { ...date } }
    // Préparer les deux écritures avant de modifier les comptes.
    destination.amount = destinationBalance / 100
    transactions.push(debit, credit)
  } else {
    transactions.push(debit)
  }
  account.amount = balance / 100
  return success({ uuid, amount: account.amount })
}

export function createWithdraw(data) {
  return createOperation(data)
}

export function createPayment(data) {
  if (!findAccount(data.idAccount)) return failure('Identifiant de compte invalide.', 404)
  const destination = findNumber(data.destNumber)
  if (!destination) return failure('Compte destinataire inexistant.', 404)
  return createOperation(data, destination)
}

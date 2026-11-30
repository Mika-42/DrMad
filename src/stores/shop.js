import { defineStore } from 'pinia'
import * as shopService from '../services/shop.service.js'
import { failure } from '../datasource/response.js'

export const useShopStore = defineStore('shop', {
  state: () => ({ shopUser: null, basket: { items: [] } }),
  actions: {
    login(credentials) {
      this.logout()
      const result = shopService.shopLogin(credentials)
      if (!result.error) {
        this.shopUser = result.data
        this.loadBasket()
      }
      return result
    },
    logout() {
      this.$reset()
    },
    loadBasket() {
      const result = shopService.getBasket({ idUser: this.shopUser?._id })
      this.basket = result.error ? { items: [] } : result.data
      return result
    },
    saveBasket(items) {
      const result = shopService.updateBasket({ idUser: this.shopUser?._id, basket: { items } })
      if (!result.error) this.basket = result.data
      return result
    },
    addItems(lines) {
      const nextItems = this.basket.items.map(line => ({ ...line }))
      for (const { item, amount } of lines) {
        if (!Number.isSafeInteger(amount) || amount < 1) return failure('Quantité d’article invalide.')
        const existing = nextItems.find(line => line.item === item)
        if (existing) existing.amount += amount
        else nextItems.push({ item, amount })
      }
      // Un ajout groupé est validé en entier avant de modifier le panier courant.
      return this.saveBasket(nextItems)
    },
    removeItem(item) {
      return this.saveBasket(this.basket.items.filter(line => line.item !== item))
    },
    clearBasket() {
      return this.saveBasket([])
    },
    loadOrders() {
      const result = shopService.getOrders({ idUser: this.shopUser?._id })
      if (!result.error) this.shopUser.orders = result.data
      return result
    },
    cancelOrder(orderUuid) {
      const result = shopService.cancelOrder({ idUser: this.shopUser?._id, orderUuid })
      if (!result.error) this.loadOrders()
      return result
    },
  },
})

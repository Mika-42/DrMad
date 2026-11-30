import { defineStore } from 'pinia'
import * as bankService from '../services/bankaccount.service.js'

export const useBankStore = defineStore('bank', {
  state: () => ({ account: null, transactions: [] }),
  actions: {
    reset() {
      this.$reset()
    },
    getAccount(number) {
      this.reset()
      const result = bankService.getAccount(number)
      if (!result.error) this.account = result.data
      return result
    },
    getTransactions() {
      const result = bankService.getTransactions(this.account?._id)
      this.transactions = result.error ? [] : result.data
      return result
    },
    createWithdraw(amount) {
      const result = bankService.createWithdraw({ idAccount: this.account?._id, amount })
      if (!result.error) this.account.amount = result.data.amount
      return result
    },
    createPayment(amount, destNumber) {
      const result = bankService.createPayment({ idAccount: this.account?._id, amount, destNumber })
      if (!result.error) this.account.amount = result.data.amount
      return result
    },
  },
})

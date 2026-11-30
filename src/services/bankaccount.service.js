import * as localSource from '../datasource/localsource.service.js'

function getAccountFromLocalSource(data) {
  return localSource.getAccount(data)
}

function getTransactionsFromLocalSource(data) {
  return localSource.getTransactions(data)
}

function createWithdrawFromLocalSource(data) {
  return localSource.createWithdraw(data)
}

function createPaymentFromLocalSource(data) {
  return localSource.createPayment(data)
}

export function getAccount(number) {
  return getAccountFromLocalSource({ number })
}

export function getTransactions(idAccount) {
  return getTransactionsFromLocalSource({ idAccount })
}

export function createWithdraw(data) {
  return createWithdrawFromLocalSource(data)
}

export function createPayment(data) {
  return createPaymentFromLocalSource(data)
}

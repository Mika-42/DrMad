import * as localSource from '../datasource/localsource.service.js'

export function shopLogin(data) {
  return localSource.shopLogin(data)
}

export function getItems() {
  return localSource.getItems()
}

export function getBasket(data) {
  return localSource.getBasket(data)
}

export function updateBasket(data) {
  return localSource.updateBasket(data)
}

export function orderBasket(data) {
  return localSource.orderBasket(data)
}

export function getOrder(data) {
  return localSource.getOrder(data)
}

export function getOrders(data) {
  return localSource.getOrders(data)
}

export function cancelOrder(data) {
  return localSource.cancelOrder(data)
}

export function payOrder(data) {
  return localSource.payOrder(data)
}

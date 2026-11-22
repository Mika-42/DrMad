<script setup>
import { useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop.js'
import { formatDate, formatMoney } from '../format.js'

const shop = useShopStore()
const router = useRouter()
shop.loadOrders()

function cancel(uuid) {
  const result = shop.cancelOrder(uuid)
  if (result.error) window.alert(result.data)
}
</script>

<template>
  <h3>Mes commandes</h3>
  <p v-if="!shop.shopUser?.orders?.length">Aucune commande.</p>
  <ul v-else>
    <li v-for="order in shop.shopUser.orders" :key="order.uuid">
      {{ formatDate(order.date) }} · {{ formatMoney(order.total) }} · {{ order.status }}
      <template v-if="order.status === 'waiting_payment'">
        <button type="button" @click="router.push({ name: 'shop-pay', params: { orderId: order.uuid } })">Payer</button>
        <button type="button" @click="cancel(order.uuid)">Annuler</button>
      </template>
    </li>
  </ul>
</template>

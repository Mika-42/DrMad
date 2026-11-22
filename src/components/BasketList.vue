<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CheckedList from './CheckedList.vue'
import { getItems, orderBasket } from '../services/shop.service.js'
import { useShopStore } from '../stores/shop.js'
import { basketTotal, lineTotal } from '../datasource/pricing.js'
import { formatMoney } from '../format.js'

const router = useRouter()
const shop = useShopStore()
shop.loadBasket()
const products = new Map(getItems().data.map(item => [item._id, item]))
const lines = computed(() => shop.basket.items.map(({ item, amount }) => ({ item: products.get(item), amount })))
const rows = computed(() => lines.value.map(({ item, amount }) => ({
  _id: item._id, name: item.name, quantity: `× ${amount}`, total: formatMoney(lineTotal(item, amount)),
})))
const total = computed(() => basketTotal(lines.value))

function report(result) {
  if (result.error) window.alert(result.data)
}

async function buy() {
  const result = orderBasket({ idUser: shop.shopUser._id, basket: shop.basket })
  if (result.error) return report(result)

  // La commande possède son propre instantané avant la remise à zéro du panier.
  report(shop.clearBasket())
  const { uuid } = result.data
  window.alert(`Commande créée : ${uuid}`)
  await router.push({ name: 'shop-pay', params: { orderId: uuid } })
}
</script>

<template>
  <section>
    <h4>Panier</h4>
    <p v-if="!rows.length">Le panier est vide.</p>
    <CheckedList
      v-else
      :data="rows" :fields="['name', 'quantity', 'total']"
      :item-button="{ show: true, text: 'Supprimer' }"
      :list-button="{ show: true, text: 'Vider le panier' }"
      @item-button-clicked="index => report(shop.removeItem(rows[index]._id))"
      @list-button-clicked="report(shop.clearBasket())"
    />
    <p>Total <strong>{{ formatMoney(total) }}</strong></p>
    <button type="button" :disabled="!rows.length" @click="buy">Acheter</button>
  </section>
</template>

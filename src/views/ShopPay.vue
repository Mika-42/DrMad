<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getOrder, payOrder } from '../services/shop.service.js'
import { useShopStore } from '../stores/shop.js'
import { formatDate, formatMoney } from '../format.js'

const props = defineProps({ orderUuid: { type: String, default: '' } })
const shop = useShopStore()
const router = useRouter()
const reference = ref('')
const transactionUuid = ref('')
const order = ref(null)

function readOrder() {
  order.value = null
  const result = getOrder({ idUser: shop.shopUser._id, orderUuid: reference.value.trim() })
  if (result.error) return window.alert(result.data)
  order.value = result.data
}

watch(() => props.orderUuid, uuid => {
  reference.value = uuid
  transactionUuid.value = ''
  const result = uuid && getOrder({ idUser: shop.shopUser._id, orderUuid: uuid })
  order.value = result && !result.error ? result.data : null
}, { immediate: true })

async function pay() {
  const result = payOrder({
    idUser: shop.shopUser._id,
    orderUuid: reference.value.trim(),
    transactionUuid: transactionUuid.value.trim(),
  })
  if (result.error) return window.alert(result.data)
  await router.push({ name: 'shop-orders' })
}
</script>

<template>
  <h3>Payer une commande</h3>
  <form @submit.prevent="pay">
    <label>
      UUID de la commande
      <input v-model="reference" required @input="order = null">
    </label>
    <button type="button" :disabled="!reference.trim()" @click="readOrder">Rechercher</button>
    <p v-if="order">Commande du {{ formatDate(order.date) }} · Total <strong>{{ formatMoney(order.total) }}</strong></p>
    <label>UUID du virement bancaire <input v-model="transactionUuid" required></label>
    <button type="submit">Payer</button>
  </form>
</template>

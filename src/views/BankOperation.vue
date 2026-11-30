<script setup>
import { onUnmounted, ref } from 'vue'
import { useBankStore } from '../stores/bank.js'

const bank = useBankStore()
const useDestination = ref(false)
const destNumber = ref('')
const amount = ref('')
const uuid = ref('')
let timeout

function submit() {
  clearTimeout(timeout)
  uuid.value = ''
  const result = useDestination.value
    ? bank.createPayment(amount.value, destNumber.value)
    : bank.createWithdraw(amount.value)
  if (result.error) return window.alert(result.data)
  uuid.value = result.data.uuid
  timeout = setTimeout(() => { uuid.value = '' }, 5000)
}

onUnmounted(() => clearTimeout(timeout))
</script>

<template>
  <h3><slot name="title">Débit / Virement</slot></h3>
  <form novalidate @submit.prevent="submit">
    <label>Montant (€) <input v-model.number="amount" type="number" min="0.01" step="0.01" required></label>
    <label><input v-model="useDestination" type="checkbox"> Destinataire</label>
    <label v-if="useDestination">N° de compte destinataire <input v-model="destNumber" required></label>
    <button type="submit">Valider</button>
    <p v-if="uuid" role="status">
      L’opération est validée avec le n° : <strong>{{ uuid }}</strong>. Vous pouvez la retrouver dans l’historique.
    </p>
  </form>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBankStore } from '../stores/bank.js'

const bank = useBankStore()
const router = useRouter()
const number = ref('')
const error = ref('')
// Le TP2 décrit un préfixe alphanumérique sur 22 caractères.
// Le TP5 montre également les variantes client et boutique ci-dessous.
const accountNumberPattern = /^(?:[a-z0-9]{22}-[0-9]{7}|[0-9]{13}-[0-9]{7}|FRSHOP[0-9]{13})$/i
const validNumber = computed(() => accountNumberPattern.test(number.value.trim()))

function updateNumber(value) {
  number.value = value
  error.value = ''
  // Une nouvelle saisie invalide immédiatement le compte et le relevé précédents.
  bank.reset()
}

async function connect() {
  if (!validNumber.value) return
  const result = bank.getAccount(number.value)
  if (result.error) error.value = result.data
  else await router.push({ name: 'bank-amount' })
}
</script>

<template>
  <h3>Compte bancaire</h3>
  <form @submit.prevent="connect">
    <label>N° de compte <input :value="number" required @input="updateNumber($event.target.value)"></label>
    <button type="submit" :disabled="!validNumber">Valider</button>
    <button type="button" :disabled="!number" @click="updateNumber('')">Réinitialiser</button>
    <p v-if="error" role="alert">{{ error }}</p>
  </form>
</template>

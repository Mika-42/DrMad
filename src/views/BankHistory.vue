<script setup>
import { computed, ref } from 'vue'
import DataTable from '../components/DataTable.vue'
import { useBankStore } from '../stores/bank.js'
import { formatTransactionDate, formatMoney } from '../format.js'

const bank = useBankStore()
bank.getTransactions()
const filter = ref(false)
const from = ref('')
const until = ref('')
const headers = [
  { label: 'Montant', name: 'money' },
  { label: 'Date', name: 'when' },
  { label: 'Sens', name: 'side' },
]

const rows = computed(() => {
  // La borne haute est minuit du lendemain en heure locale. Cela inclut la
  // journée choisie même lors d'un changement d'heure.
  const lower = filter.value && from.value ? new Date(`${from.value}T00:00:00`).getTime() : -Infinity
  const upper = filter.value && until.value ? nextDay(until.value) : Infinity
  return bank.transactions
    .map(transaction => ({ ...transaction, timestamp: Date.parse(transaction.date.$date) }))
    .filter(({ timestamp }) => timestamp >= lower && timestamp < upper)
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(transaction => ({
      ...transaction,
      money: formatMoney(transaction.amount),
      when: formatTransactionDate(transaction.date),
      side: transaction.amount < 0 ? 'S' : 'D',
    }))
})

function nextDay(value) {
  const date = new Date(`${value}T00:00:00`)
  return date.setDate(date.getDate() + 1)
}

function changeFrom(event) {
  const value = event.target.value
  from.value = value && until.value && value > until.value ? '' : value
  event.target.value = from.value
}

function changeUntil(event) {
  const value = event.target.value
  until.value = value && from.value && value < from.value ? '' : value
  event.target.value = until.value
}

function showSelected(items) {
  window.alert(items.length ? items.map(item => item.uuid).join('\n') : 'Aucune transaction sélectionnée.')
}
</script>

<template>
  <h3><slot name="title">Opérations passées</slot></h3>
  <fieldset>
    <legend>Période</legend>
    <label><input v-model="filter" type="checkbox"> Filtrer par période</label>
    <template v-if="filter">
      <label>Du <input type="date" :value="from" @change="changeFrom"></label>
      <label>Au <input type="date" :value="until" @change="changeUntil"></label>
    </template>
  </fieldset>
  <p v-if="!rows.length">Aucune transaction pour cette période.</p>
  <DataTable
    :headers="headers" :items="rows" item-check item-button table-button
    @item-clicked="item => showSelected([item])"
    @table-clicked="showSelected"
  >
    <template #item-button>Détails</template>
    <template #table-button>Voir</template>
  </DataTable>
</template>

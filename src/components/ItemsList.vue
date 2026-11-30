<script setup>
import { computed, reactive } from 'vue'
import CheckedList from './CheckedList.vue'
import { useFilteredSelection } from './useFilteredSelection.js'
import { getItems } from '../services/shop.service.js'
import { useShopStore } from '../stores/shop.js'
import { formatMoney } from '../format.js'

const shop = useShopStore()
const products = getItems().data
const filters = reactive({ byPrice: false, maxPrice: null, byName: false, name: '', inStock: false })
const rows = computed(() => products
  .filter(item => (!filters.byPrice || filters.maxPrice === null || item.price < filters.maxPrice)
    && (!filters.byName || item.name.toLowerCase().includes(filters.name.trim().toLowerCase()))
    && (!filters.inStock || item.stock > 0))
  .map(item => ({
    _id: item._id,
    name: item.name,
    price: formatMoney(item.price),
    offers: item.promotion.map(({ discount, amount }) => `${discount} % dès ${amount}`).join(' · '),
  })))

const { checked, toggle, clearItems } = useFilteredSelection(rows)

function updatePrice(event) {
  const { value, valueAsNumber, validity } = event.target
  filters.maxPrice = !value && !validity.badInput ? null : valueAsNumber
}

function addEntries(entries, clearSelection = false) {
  if (!entries.length) return
  const selectedRows = entries.map(({ index }) => rows.value[index])
  const result = shop.addItems(entries.map(({ amount }, index) => ({
    item: selectedRows[index]._id, amount,
  })))
  if (result.error) window.alert(result.data)
  else if (clearSelection) clearItems(selectedRows)
}
</script>

<template>
  <section>
    <h4>Les virus</h4>
    <fieldset>
      <legend>Filtres</legend>
      <label><input v-model="filters.byPrice" type="checkbox"> Par prix</label>
      <label v-show="filters.byPrice">
        Prix inférieur à (€)
        <input type="number" min="0" step="0.01" @input="updatePrice">
      </label>
      <label><input v-model="filters.byName" type="checkbox"> Par nom</label>
      <label v-if="filters.byName">Nom <input v-model="filters.name" type="search"></label>
      <label><input v-model="filters.inStock" type="checkbox"> En stock</label>
    </fieldset>
    <p v-if="!rows.length">Aucun article ne correspond aux filtres.</p>
    <CheckedList
      :data="rows" :fields="['name', 'price', 'offers']" item-check item-amount :checked="checked"
      :item-button="{ show: true, text: 'Au panier' }"
      :list-button="{ show: rows.length > 0, text: 'Ajouter la sélection au panier' }"
      @checked-changed="toggle"
      @item-button-clicked="addEntries([$event])"
      @list-button-clicked="addEntries($event, true)"
    />
  </section>
</template>

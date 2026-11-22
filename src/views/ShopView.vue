<script setup>
import { computed } from 'vue'
import NavBar from '../components/NavBar.vue'
import { useShopStore } from '../stores/shop.js'

const shop = useShopStore()
const links = computed(() => shop.shopUser ? [
  { label: 'Acheter', to: '/shop/buy' },
  { label: 'Payer', to: '/shop/pay' },
  { label: 'Mes commandes', to: '/shop/orders' },
  { label: 'Logout', to: '/shop/logout' },
] : [{ label: 'Login', to: '/shop/login' }])
</script>

<template>
  <section>
    <h2>Boutique</h2>
    <NavBar :links="links" aria-label="Navigation boutique" />
    <RouterView name="shopmain" />
  </section>
</template>

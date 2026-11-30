<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop.js'

const shop = useShopStore()
const router = useRouter()
const login = ref('')
const password = ref('')

async function connect() {
  const result = shop.login({ login: login.value.trim(), password: password.value })
  if (result.error) return window.alert(result.data)
  await router.push({ name: 'shop-buy' })
}
</script>

<template>
  <h3>Connexion à la boutique</h3>
  <form @submit.prevent="connect">
    <label>Identifiant <input v-model="login" autocomplete="username" required></label>
    <label>Mot de passe <input v-model="password" type="password" autocomplete="current-password" required></label>
    <button type="submit">Connexion</button>
  </form>
</template>

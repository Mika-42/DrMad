<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBankStore } from '../stores/bank.js'

const bank = useBankStore()
const router = useRouter()
let timeout

onMounted(() => {
  timeout = setTimeout(() => {
    bank.reset()
    router.replace({ name: 'bank-home' })
  }, 1000)
})

onUnmounted(() => clearTimeout(timeout))
</script>

<template>
  <p role="status">Déconnexion du compte…</p>
</template>

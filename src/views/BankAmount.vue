<script setup>
import { useBankStore } from '../stores/bank.js'

const bank = useBankStore()
</script>

<template>
  <h3>Solde du compte courant</h3>
  <slot v-if="bank.account" name="account-amount" :amount="bank.account.amount">{{ bank.account.amount }}</slot>
</template>

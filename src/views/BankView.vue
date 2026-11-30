<script setup>
import { computed } from 'vue'
import NavBar from '../components/NavBar.vue'
import VerticalMenu from '../components/VerticalMenu.vue'
import { useBankStore } from '../stores/bank.js'

const bank = useBankStore()
const links = computed(() => bank.account
  ? [{ label: 'Déconnexion', to: '/bank/logout' }]
  : [{ label: 'Mon compte', to: '/bank/account' }])
const items = [
  { type: 'title', label: 'Opérations' },
  { type: 'link', label: 'Solde', to: '/bank/amount' },
  { type: 'link', label: 'Débit / Virement', to: '/bank/operation' },
  { type: 'title', label: 'États' },
  { type: 'link', label: 'Historique', to: '/bank/history' },
]
</script>

<template>
  <section>
    <h2>Banque</h2>
    <NavBar :links="links" aria-label="Navigation banque" />
    <div class="bank-layout">
      <VerticalMenu :items="items" :disabled="!bank.account" aria-label="Opérations bancaires">
        <template #menu-title="{ label }"><strong><u>{{ label }}</u></strong></template>
      </VerticalMenu>
      <section class="bank-content">
        <RouterView name="bankmain" v-slot="{ Component, route }">
          <!-- Le slot du solde est fourni par le cadre même si la vue est routée. -->
          <component :is="Component" v-if="route.name === 'bank-amount'">
            <template #account-amount="{ amount }">
              <label>
                Solde actuel
                <input readonly :value="`${amount} €`" :class="{ negative: amount < 0, positive: amount > 0 }">
              </label>
            </template>
          </component>
          <component :is="Component" v-else />
        </RouterView>
      </section>
    </div>
  </section>
</template>

<style scoped>
.bank-layout { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 2rem; margin-top: 1rem; }
.bank-content > :first-child { margin-top: 0; }
.negative { color: #b11d27; }
.positive { color: #11612e; }
@media (max-width: 640px) {
  .bank-layout { grid-template-columns: minmax(0, 1fr); gap: 1rem; }
}
</style>

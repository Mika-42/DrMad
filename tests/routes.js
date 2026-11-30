import { createApp, nextTick } from 'vue'
import { createPinia } from 'pinia'
import App from '../src/App.vue'
import router from '../src/router/index.js'
import { useShopStore } from '../src/stores/shop.js'
import { useBankStore } from '../src/stores/bank.js'

const results = []
function check(condition, message) {
  if (!condition) throw Error(message)
  results.push(message)
}
try {
  await router.push('/')
  const pinia = createPinia()
  createApp(App).use(pinia).use(router).mount('#app')
  await router.isReady(); await nextTick()
  check(document.querySelector('#app').textContent.includes('Bienvenue DrMad'), 'Accueil global')
  async function visit(path) {
    await router.push({ path, force: true })
    await nextTick()
  }
  await visit('/shop/buy')
  check(location.pathname === '/shop/login', 'Les achats requièrent une session boutique')
  await visit('/bank/history')
  check(location.pathname === '/bank/account', 'Le relevé requiert un compte courant')
  useShopStore(pinia).login({ login: 'drmad', password: 'drmad' })
  useBankStore(pinia).getAccount('8901234567890-0000666')
  const routes = [
    ['/shop', 'Bienvenue à la boutique'], ['/shop/home', 'Bienvenue à la boutique'],
    ['/shop/login', 'Connexion à la boutique'], ['/shop/buy', 'Acheter'],
    ['/shop/orders', 'Mes commandes'], ['/shop/pay', 'Payer une commande'],
    ['/shop/pay/reference-test', 'Payer une commande'],
    ['/bank', 'Bienvenue à la banque'], ['/bank/home', 'Bienvenue à la banque'],
    ['/bank/account', 'Compte bancaire'], ['/bank/amount', 'Solde du compte courant'],
    ['/bank/operation', 'Montant'], ['/bank/history', 'Opérations passées'],
  ]
  for (const [path, text] of routes) {
    await visit(path)
    check(location.pathname === path && document.querySelector('main').textContent.includes(text), path)
    check(document.querySelector('h2')?.textContent === (path.startsWith('/shop') ? 'Boutique' : 'Banque'), 'Cadre conservé')
  }
  const orderInput = () => document.querySelector('main form input').value
  await visit('/shop/pay/reference-test')
  check(orderInput() === 'reference-test', 'UUID prérempli')
  await visit('/shop/pay/autre-reference')
  check(orderInput() === 'autre-reference', 'Props orderUuid mise à jour')
  await visit('/shop/pay')
  check(orderInput() === '', 'Paramètre absent correctement effacé')
  check(document.querySelectorAll('nav').length === 2, 'Navigation boutique distincte de la globale')
  document.body.dataset.testStatus = 'passed'
} catch (error) {
  document.body.dataset.testStatus = 'failed'
  results.push(error.stack)
  console.error(error)
}
document.querySelector('#result').textContent = JSON.stringify({ status: document.body.dataset.testStatus, checks: results }, null, 2)

import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ShopView from '../views/ShopView.vue'
import BankView from '../views/BankView.vue'
import ShopHome from '../views/ShopHome.vue'
import ShopLogin from '../views/ShopLogin.vue'
import ShopBuy from '../views/ShopBuy.vue'
import ShopPay from '../views/ShopPay.vue'
import ShopOrders from '../views/ShopOrders.vue'
import BankHome from '../views/BankHome.vue'
import BankAccount from '../views/BankAccount.vue'
import BankAmount from '../views/BankAmount.vue'
import BankOperation from '../views/BankOperation.vue'
import BankHistory from '../views/BankHistory.vue'
import BankLogout from '../views/BankLogout.vue'
import { useBankStore } from '../stores/bank.js'
import { useShopStore } from '../stores/shop.js'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/shop', component: ShopView,
      children: [
        { path: 'home', alias: '/shop', name: 'shop-home', components: { shopmain: ShopHome } },
        { path: 'login', name: 'shop-login', components: { shopmain: ShopLogin } },
        { path: 'buy', name: 'shop-buy', meta: { shopSession: true }, components: { shopmain: ShopBuy } },
        {
          path: 'pay/:orderId?', name: 'shop-pay', meta: { shopSession: true }, components: { shopmain: ShopPay },
          props: { shopmain: route => ({ orderUuid: typeof route.params.orderId === 'string' ? route.params.orderId : '' }) },
        },
        { path: 'orders', name: 'shop-orders', meta: { shopSession: true }, components: { shopmain: ShopOrders } },
        {
          path: 'logout', components: { shopmain: ShopHome },
          beforeEnter: () => {
            useShopStore().logout()
            return { name: 'shop-home' }
          },
        },
      ],
    },
    {
      path: '/bank', component: BankView,
      children: [
        { path: 'home', alias: '/bank', name: 'bank-home', components: { bankmain: BankHome } },
        { path: 'account', name: 'bank-account', components: { bankmain: BankAccount } },
        { path: 'amount', name: 'bank-amount', meta: { bankSession: true }, components: { bankmain: BankAmount } },
        { path: 'operation', name: 'bank-operation', meta: { bankSession: true }, components: { bankmain: BankOperation } },
        { path: 'history', name: 'bank-history', meta: { bankSession: true }, components: { bankmain: BankHistory } },
        { path: 'logout', name: 'bank-logout', meta: { bankSession: true }, components: { bankmain: BankLogout } },
      ],
    },
  ],
})

// Les URLs directes suivent les mêmes préconditions que les menus.
router.beforeEach(to => {
  if (to.meta.shopSession && !useShopStore().shopUser) return { name: 'shop-login' }
  if (to.meta.bankSession && !useBankStore().account) return { name: 'bank-account' }
})

export default router

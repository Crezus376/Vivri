import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Produits from '../pages/Produits.vue'
import Checkout from '../pages/Checkout.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/produits', component: Produits },
  { path: '/checkout', component: Checkout },
]

export default createRouter({
  history: createWebHistory(),
  routes
})

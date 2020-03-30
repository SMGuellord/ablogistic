import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '../views/Home.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/envoi',
    name: 'Envoi',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "envoi" */ '../views/Envoi.vue')
  },
  {
    path: '/retrait',
    name: 'Retrait',
    component:() => import('../views/Retrait.vue')
  },
  {
    path: '/transactions',
    name: 'Transactions',
    component:() => import('../views/Transactions.vue')
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router

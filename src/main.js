import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import Login from './components/Login.vue'
import Register from './components/Register.vue'
import Approve from './components/Approve.vue'
import Main from './components/Main.vue'
import Sites from './components/Sites.vue'
import Users from './components/Users.vue'
import Orders from './components/Orders.vue'
import Prices from './components/Prices.vue'



import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"

import { createWebHashHistory , createWebHistory, createRouter } from 'vue-router'

import auth from './auth.js'

const routes = [
  { path: '/login', component: Login, meta: { requiresAuth: false } },
  { path: '/register', component: Register, meta: { requiresAuth: false } },
  { path: '/approve/:reg_code', component: Approve, meta: { requiresAuth: false } },
  { path: '/approve', component: Approve, meta: { requiresAuth: false } },
  { path: '/', component: Main, meta: { requiresAuth: true } },
  { path: '/sites', component: Sites, meta: { requiresAuth: true } },
  { path: '/users', component: Users, meta: { requiresAuth: true } },
  { path: '/orders', component: Orders, meta: { requiresAuth: true } },
  { path: '/prices', component: Prices, meta: { requiresAuth: true } },

  
  //{ path: '/', component: Items, meta: { requiresAuth: true } },
  // { path: '/item/:item_id', component: Item, meta: { requiresAuth: true } },
  
]











const router = createRouter({
  //history: createWebHashHistory (),
  history: createWebHistory (),
  routes,
})

const short_check_pattern = /\/checklist\/.*/
console.log(location.pathname)
console.log(short_check_pattern.test(location.pathname))
if(!short_check_pattern.test(location.pathname)){
    router.beforeEach((to, from) => auth(to,from))
    createApp(App).use(router).mount('#app')
} else {
    createApp(Checklist).use(router).mount('#app')
}




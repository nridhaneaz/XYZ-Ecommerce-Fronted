import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import CollectionPage from '../views/CollectionPage.vue'
import ServiceCenterPage from '../views/ServiceCenterPage.vue'
import ContactPage from '../views/ContactPage.vue'
import ProductDetailPage from '../views/ProductDetailPage.vue'
import LoginPage from '../views/LoginPage.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/collections/:collection', component: CollectionPage },
  { path: '/collections', redirect: '/collections/all' },
  { path: '/collections/sale', component: CollectionPage },
  { path: '/pages/service-center', component: ServiceCenterPage },
  { path: '/pages/contact', component: ContactPage },
  { path: '/products/:slug', component: ProductDetailPage },
  { path: '/account/login', component: LoginPage },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

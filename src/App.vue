<template>
  <AppHeader />
  <CartDrawer />
  <RouterView />
  <PromiseBanner />
  <AppFooter />
  <MobileBottomNav />
</template>

<script setup>
import AppHeader    from './components/AppHeader.vue'
import CartDrawer   from './components/CartDrawer.vue'
import AppFooter    from './components/AppFooter.vue'
import PromiseBanner from './components/PromiseBanner.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'
</script>

<style>
* { box-sizing: border-box; }
body { margin: 0; }
</style>

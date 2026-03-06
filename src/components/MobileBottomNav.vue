<template>
  <nav class="mobile-bottom-nav">
    <RouterLink to="/" class="nav-item" :class="{ active: $route.path === '/' }">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
      <span>Home</span>
    </RouterLink>

    <RouterLink to="/collections/sale" class="nav-item" :class="{ active: $route.path.includes('/sale') }">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M15 9l-6 6"/>
        <circle cx="9.5" cy="9.5" r="0.5" fill="currentColor"/>
        <circle cx="14.5" cy="14.5" r="0.5" fill="currentColor"/>
      </svg>
      <span>Offer</span>
    </RouterLink>

    <RouterLink to="/collections" class="nav-item nav-item-center" :class="{ active: $route.path.includes('/collections') }">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
      <span>Categories</span>
    </RouterLink>

    <button @click="handleCartClick" class="nav-item" :class="{ active: isCartOpen }">
      <div class="cart-icon-wrapper">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
      </div>
      <span>Cart</span>
    </button>

    <a href="https://wa.me/1234567890" target="_blank" class="nav-item">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      <span>Chat</span>
    </a>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useCart } from '../composables/useCart'

const { items, isOpen, toggleCart } = useCart()

const cartCount = computed(() => {
  if (!items || items.length === 0) return 0
  return items.reduce((sum, item) => sum + item.qty, 0)
})

const isCartOpen = computed(() => isOpen.value)

const handleCartClick = () => {
  toggleCart()
}
</script>

<style scoped>
.mobile-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 8px 8px max(8px, env(safe-area-inset-bottom));
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06);
  z-index: 900;
  border-top: 1px solid #f0f0f0;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 12px;
  color: #666666;
  transition: all 0.25s ease;
  border-radius: 12px;
  min-width: 64px;
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  flex: 1;
  max-width: 80px;
}

.nav-item svg {
  width: 24px;
  height: 24px;
  transition: all 0.25s ease;
}

.nav-item span {
  font-size: 0.7rem;
  font-weight: 500;
  transition: all 0.25s ease;
  letter-spacing: 0.3px;
}

.nav-item:active {
  transform: scale(0.95);
}

.nav-item.active {
  color: var(--accent, #3b82f6);
}

.nav-item.active svg {
  color: var(--accent, #3b82f6);
}

.nav-item-center {
  position: relative;
}

/* Cart Icon with Badge */
.cart-icon-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -10px;
  background: #ef4444;
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
  line-height: 1;
  border: 2px solid #ffffff;
  box-shadow: 0 2px 4px rgba(239, 68, 68, 0.3);
}

/* WhatsApp icon styling */
.nav-item:last-child svg {
  color: #25D366;
}

.nav-item:last-child.active svg {
  color: #128C7E;
}

/* Hide on desktop */
@media (min-width: 769px) {
  .mobile-bottom-nav {
    display: none;
  }
}

/* Mobile optimizations */
@media (max-width: 480px) {
  .nav-item {
    padding: 6px 8px;
    min-width: 58px;
    gap: 3px;
  }

  .nav-item svg {
    width: 22px;
    height: 22px;
  }

  .nav-item span {
    font-size: 0.65rem;
  }
}

/* Very small screens */
@media (max-width: 360px) {
  .nav-item {
    padding: 6px 6px;
    min-width: 52px;
  }

  .nav-item svg {
    width: 20px;
    height: 20px;
  }

  .nav-item span {
    font-size: 0.6rem;
  }
}
</style>

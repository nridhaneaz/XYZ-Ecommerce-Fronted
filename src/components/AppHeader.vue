<template>
  <!-- Announcement Bar -->
  <div class="announcement-bar">
    <p>🎉 Free Shipping on orders over ৳999 &nbsp;|&nbsp; Cash On Delivery Available &nbsp;|&nbsp; <strong>#GETXYZED</strong></p>
  </div>

  <!-- Main Header -->
  <header class="header" :class="{ scrolled: isScrolled }">
    <div class="container header-inner">
      <!-- Mobile: Hamburger + Logo -->
      <div class="mobile-left hide-desktop">
        <button class="icon-btn hamburger-btn" @click="mobileOpen = !mobileOpen">
          <svg v-if="!mobileOpen" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          <svg v-else width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <RouterLink to="/" class="logo mobile-logo">
          <span class="logo-text">XYZ</span>
        </RouterLink>
      </div>

      <!-- Desktop: Logo -->
      <RouterLink to="/" class="logo desktop-logo hide-mobile">
        <span class="logo-text">XYZ</span>
        <span class="logo-tagline">WORLD</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <nav class="desktop-nav hide-mobile">
        <RouterLink v-for="link in navLinks" :key="link.label" :to="link.href" class="nav-link">
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Actions -->
      <div class="header-actions">
        <button class="icon-btn" @click="searchOpen = true" title="Search">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
        </button>
        <RouterLink to="/account/login" class="icon-btn" title="Account">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </RouterLink>
        <button class="icon-btn cart-btn" @click="toggleCart" title="Cart">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span v-if="itemCount > 0" class="cart-count">{{ itemCount }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="mobileOpen" class="mobile-menu">
        <RouterLink v-for="link in navLinks" :key="link.label" :to="link.href" class="mobile-nav-link" @click="mobileOpen = false">
          {{ link.label }}
        </RouterLink>
        <div class="mobile-actions">
          <button @click="searchOpen = true; mobileOpen = false">🔍 Search</button>
          <RouterLink to="/account/login" @click="mobileOpen = false">👤 Account</RouterLink>
        </div>
      </div>
    </transition>
  </header>

  <!-- Search Modal -->
  <transition name="fade">
    <div v-if="searchOpen" class="search-modal" @click.self="searchOpen = false">
      <div class="search-box">
        <input ref="searchInput" v-model="searchQuery" type="text" placeholder="Search products…" @keyup.enter="doSearch" />
        <button class="btn-accent" @click="doSearch">Search</button>
        <button class="close-search" @click="searchOpen = false">✕</button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import { navLinks } from '../data/products.js'
import { useCart } from '../composables/useCart.js'

const { itemCount, toggleCart } = useCart()

const isScrolled  = ref(false)
const mobileOpen  = ref(false)
const searchOpen  = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

function handleScroll() {
  isScrolled.value = window.scrollY > 60
}

function doSearch() {
  if (searchQuery.value.trim()) {
    window.location.href = `/search?q=${encodeURIComponent(searchQuery.value)}`
  }
}

watch(searchOpen, async (val) => {
  if (val) {
    await nextTick()
    searchInput.value?.focus()
  }
})

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
/* Announcement */
.announcement-bar {
  background: var(--accent);
  color: #fff;
  text-align: center;
  padding: 8px 16px;
  font-size: .82rem;
  font-weight: 500;
}

/* Header */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--surface);
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition), box-shadow var(--transition);
}
.header.scrolled {
  border-bottom-color: var(--border);
  box-shadow: 0 2px 12px rgba(0,0,0,.06);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 28px;
  height: var(--header-h);
}

/* Logo */
.logo { display: flex; align-items: baseline; gap: 4px; }
.logo-text {
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--accent);
  letter-spacing: -1px;
}
.logo-tagline {
  font-size: .72rem;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* Mobile Logo Section */
.mobile-left {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: auto;
}

.mobile-logo .logo-text {
  font-size: 1.5rem;
  color: var(--accent);
}

.hamburger-btn {
  padding: 0;
  margin: 0;
}

/* Nav */
.desktop-nav { display: flex; align-items: center; gap: 4px; margin-right: auto; }
.nav-link {
  padding: 6px 14px;
  border-radius: 6px;
  font-size: .9rem;
  font-weight: 500;
  color: var(--text);
  transition: background var(--transition), color var(--transition);
}
.nav-link:hover { background: var(--accent-light); color: var(--accent); }

/* Actions */
.header-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  color: var(--text);
  transition: background var(--transition), color var(--transition);
}
.icon-btn:hover { background: var(--accent-light); color: var(--accent); }
.icon-btn:active { transform: scale(0.95); }

.cart-count {
  position: absolute;
  top: 4px;
  right: 4px;
  background: var(--accent);
  color: #fff;
  font-size: .65rem;
  font-weight: 700;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Mobile Menu */
.mobile-menu {
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding: 12px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mobile-nav-link {
  padding: 10px 8px;
  font-size: 1rem;
  font-weight: 500;
  border-bottom: 1px solid var(--border);
}
.mobile-nav-link:last-of-type { border-bottom: none; }
.mobile-actions {
  display: flex;
  gap: 16px;
  padding-top: 12px;
  font-size: .9rem;
  color: var(--text-muted);
}
.mobile-actions button,
.mobile-actions a { color: var(--text-muted); }

/* Search Modal */
.search-modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.5);
  z-index: 300;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 120px;
}
.search-box {
  background: #fff;
  border-radius: var(--radius);
  padding: 20px;
  width: min(560px, calc(100% - 40px));
  display: flex;
  gap: 10px;
  align-items: center;
  box-shadow: var(--shadow);
}
.search-box input {
  flex: 1;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 1rem;
  outline: none;
  transition: border-color var(--transition);
}
.search-box input:focus { border-color: var(--accent); }
.close-search {
  color: var(--text-muted);
  font-size: 1.1rem;
  padding: 8px;
  border-radius: 6px;
  transition: background var(--transition);
}
.close-search:hover { background: #f5f5f5; }

/* Transitions */
.slide-down-enter-active,
.slide-down-leave-active { transition: all .25s ease; }
.slide-down-enter-from,
.slide-down-leave-to { opacity: 0; transform: translateY(-8px); }

.fade-enter-active,
.fade-leave-active { transition: opacity .2s; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

/* Mobile Styles */
@media (max-width: 768px) {
  .header {
    background: #1e293b;
  }
  
  .header-inner {
    height: 56px;
    padding-inline: 12px;
  }
  
  .mobile-logo .logo-text {
    color: #3dd8d0;
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: 1px;
  }
  
  .icon-btn {
    color: #ffffff;
    width: 36px;
    height: 36px;
  }
  
  .icon-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #ffffff;
  }
  
  .hamburger-btn svg {
    width: 24px;
    height: 24px;
  }
  
  .header-actions {
    gap: 4px;
  }
  
  .cart-count {
    background: #ef4444;
    top: 2px;
    right: 2px;
  }
  
  .mobile-menu {
    background: #1e293b;
    border-top-color: #334155;
  }
  
  .mobile-nav-link {
    color: #ffffff;
    border-bottom-color: #334155;
  }
  
  .mobile-actions button,
  .mobile-actions a {
    color: #94a3b8;
  }
}

@media (min-width: 769px) {
  .hide-mobile { display: flex !important; }
  .hide-desktop { display: none !important; }
}

@media (max-width: 768px) {
  .hide-mobile { display: none !important; }
  .hide-desktop { display: flex !important; }
}
</style>

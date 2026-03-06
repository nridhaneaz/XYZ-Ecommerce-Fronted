<template>
  <!-- Backdrop -->
  <transition name="fade">
    <div v-if="isOpen" class="cart-backdrop" @click="closeCart" />
  </transition>

  <!-- Drawer -->
  <transition name="slide-right">
    <div v-if="isOpen" class="cart-drawer">
      <!-- Header -->
      <div class="drawer-header">
        <h3>Your Cart <span v-if="itemCount > 0">({{ itemCount }})</span></h3>
        <button class="drawer-close" @click="closeCart">
          <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Empty -->
      <div v-if="items.length === 0" class="cart-empty">
        <svg width="64" height="64" fill="none" stroke="#ccc" stroke-width="1.5" viewBox="0 0 24 24">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <p>Your cart is empty</p>
        <a href="/collections/all" class="btn-accent" @click="closeCart">Shop Now</a>
      </div>

      <!-- Items -->
      <div v-else class="cart-items">
        <div v-for="item in items" :key="item.id" class="cart-item">
          <img :src="item.img" :alt="item.name" />
          <div class="item-info">
            <p class="item-name">{{ item.name }}</p>
            <p class="item-price">৳{{ item.price.toLocaleString() }}</p>
            <div class="qty-row">
              <button class="qty-btn" @click="updateQty(item.id, -1)">−</button>
              <span class="qty-val">{{ item.qty }}</span>
              <button class="qty-btn" @click="updateQty(item.id, 1)">+</button>
              <button class="remove-btn" @click="removeItem(item.id)" title="Remove">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/><path d="M14 11v6"/>
                </svg>
              </button>
            </div>
          </div>
          <span class="item-total">৳{{ (item.price * item.qty).toLocaleString() }}</span>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="items.length > 0" class="drawer-footer">
        <div class="subtotal-row">
          <span>Subtotal</span>
          <strong>৳{{ subtotal.toLocaleString() }}</strong>
        </div>
        <p class="shipping-note">Shipping calculated at checkout</p>

        <label class="terms-label">
          <input type="checkbox" v-model="termsChecked" />
          <span>I agree to the <a href="/terms" target="_blank">Terms of Service</a></span>
        </label>

        <button
          class="checkout-btn btn-accent"
          :disabled="!termsChecked"
          @click="checkout"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCart } from '../composables/useCart.js'

const { items, isOpen, itemCount, subtotal, closeCart, removeItem, updateQty } = useCart()
const termsChecked = ref(false)

function checkout() {
  if (termsChecked.value) {
    window.location.href = '/checkout'
  }
}
</script>

<style scoped>
.cart-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.45);
  z-index: 200;
}

.cart-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(420px, 100vw);
  background: var(--surface);
  z-index: 201;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 30px rgba(0,0,0,.12);
}

/* Header */
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}
.drawer-header h3 { font-size: 1.1rem; font-weight: 700; }
.drawer-close {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: background var(--transition);
}
.drawer-close:hover { background: #f5f5f5; }

/* Empty */
.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--text-muted);
  padding: 40px;
}
.cart-empty p { font-size: 1rem; }

/* Items */
.cart-items { flex: 1; overflow-y: auto; padding: 16px 24px; display: flex; flex-direction: column; gap: 16px; }

.cart-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}
.cart-item img {
  width: 72px;
  height: 72px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
  background: #f4f4f4;
}

.item-info { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.item-name { font-size: .88rem; font-weight: 600; line-height: 1.3; }
.item-price { font-size: .82rem; color: var(--text-muted); }

.qty-row { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
.qty-btn {
  width: 28px;
  height: 28px;
  border: 1.5px solid var(--border);
  border-radius: 6px;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition);
}
.qty-btn:hover { border-color: var(--accent); color: var(--accent); }
.qty-val { font-size: .9rem; font-weight: 600; min-width: 20px; text-align: center; }

.remove-btn {
  margin-left: auto;
  color: #ef4444;
  display: flex;
  align-items: center;
}
.item-total { font-size: .9rem; font-weight: 700; white-space: nowrap; }

/* Footer */
.drawer-footer {
  padding: 20px 24px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.subtotal-row {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
}
.subtotal-row strong { font-size: 1.05rem; }
.shipping-note { font-size: .78rem; color: var(--text-muted); text-align: center; }

.terms-label { display: flex; align-items: center; gap: 8px; font-size: .82rem; cursor: pointer; }
.terms-label input { accent-color: var(--accent); width: 16px; height: 16px; }
.terms-label a { color: var(--accent); text-decoration: underline; }

.checkout-btn {
  width: 100%;
  padding: 13px;
  font-size: .95rem;
  border-radius: 50px;
}
.checkout-btn:disabled { opacity: .45; cursor: not-allowed; }
.checkout-btn:disabled:hover { background: var(--accent); transform: none; }

/* Transitions */
.fade-enter-active, .fade-leave-active { transition: opacity .25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-right-enter-active, .slide-right-leave-active {
  transition: transform .3s cubic-bezier(.4, 0, .2, 1);
}
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
</style>

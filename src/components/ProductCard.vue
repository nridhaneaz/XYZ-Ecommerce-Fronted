<template>
  <div class="product-card" :class="{ 'sold-out': product.soldOut }">
    <RouterLink :to="product.slug" class="card-img-link">
      <div class="card-img-wrap">
        <img
          :src="hovered ? (product.hoverImg || product.img) : product.img"
          :alt="product.name"
          loading="lazy"
          class="product-img"
          @mouseenter="hovered = true"
          @mouseleave="hovered = false"
        />
        <!-- Badges -->
        <div class="badges">
          <span v-if="product.badge" class="badge" :class="`badge-${product.badge.toLowerCase()}`">
            {{ product.badge }}
          </span>
          <span v-if="product.soldOut" class="badge badge-sold">Sold Out</span>
        </div>
      </div>
    </RouterLink>

    <div class="card-body">
      <RouterLink :to="product.slug" class="product-name">{{ product.name }}</RouterLink>

      <div class="rating-row" v-if="product.rating">
        <span class="stars">{{ '★'.repeat(Math.round(product.rating)) }}{{ '☆'.repeat(5 - Math.round(product.rating)) }}</span>
        <span class="review-count">({{ product.reviews }})</span>
      </div>

      <div class="price-row">
        <span class="price">৳{{ product.price.toLocaleString() }}</span>
        <span v-if="product.originalPrice" class="original-price">৳{{ product.originalPrice.toLocaleString() }}</span>
        <span v-if="product.originalPrice" class="discount-pct">
          {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% OFF
        </span>
      </div>

      <button
        class="add-btn"
        :class="{ 'sold-out-btn': product.soldOut }"
        :disabled="product.soldOut"
        @click.prevent="handleAdd"
      >
        {{ product.soldOut ? 'Sold Out' : 'Add to Cart' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '../composables/useCart.js'

const props = defineProps({
  product: { type: Object, required: true },
})

const { addToCart } = useCart()
const hovered = ref(false)

function handleAdd() {
  if (!props.product.soldOut) addToCart(props.product)
}
</script>

<style scoped>
.product-card {
  background: var(--surface);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,.06);
  transition: box-shadow var(--transition), transform var(--transition);
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  box-shadow: var(--shadow);
  transform: translateY(-3px);
}

.card-img-link { display: block; }
.card-img-wrap {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f4f4f4;
}
.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .45s ease;
}
.product-card:hover .product-img { transform: scale(1.04); }

.badges {
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.badge-sold { background: #6b7280; color: #fff; }

.card-body {
  padding: 14px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.product-name {
  font-size: .92rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rating-row { display: flex; align-items: center; gap: 6px; }
.stars { color: #f5a623; font-size: .85rem; letter-spacing: 1px; }
.review-count { font-size: .78rem; color: var(--text-muted); }

.price-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 2px; }
.price { font-size: 1rem; font-weight: 700; color: var(--text); }
.original-price { font-size: .85rem; color: var(--text-muted); text-decoration: line-through; }
.discount-pct { font-size: .75rem; font-weight: 700; color: #ef4444; }

.add-btn {
  margin-top: auto;
  padding: 9px 0;
  border-radius: 50px;
  background: #111111;
  color: #fff;
  font-weight: 600;
  font-size: .88rem;
  transition: background var(--transition);
  width: 100%;
}
.add-btn:hover:not(:disabled) { background: #333333; }
.add-btn.sold-out-btn {
  background: #e5e7eb;
  color: #9ca3af;
  cursor: not-allowed;
}

.sold-out { opacity: .78; }
</style>

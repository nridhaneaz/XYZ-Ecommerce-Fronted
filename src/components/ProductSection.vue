<template>
  <section class="section-gap product-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">{{ title }}</h2>
        <a v-if="viewAllHref" :href="viewAllHref" class="btn-outline view-all">View All</a>
      </div>

      <div class="slider-wrapper">
        <button class="slider-arrow left" @click="scroll(-1)" aria-label="Previous">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>

        <div class="products-track" ref="trackRef">
          <ProductCard v-for="product in products" :key="product.id" :product="product" />
        </div>

        <button class="slider-arrow right" @click="scroll(1)" aria-label="Next">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from './ProductCard.vue'

defineProps({
  title: { type: String, required: true },
  products: { type: Array, required: true },
  viewAllHref: { type: String, default: null },
})

const trackRef = ref(null)

function scroll(dir) {
  if (!trackRef.value) return
  const cardWidth = trackRef.value.querySelector('.product-card')?.offsetWidth ?? 260
  trackRef.value.scrollBy({ left: dir * (cardWidth + 16) * 2, behavior: 'smooth' })
}
</script>

<style scoped>
.product-section { background: var(--bg); }

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}
.section-header .section-title { margin-bottom: 0; }
.view-all { padding: 8px 20px; font-size: .85rem; }

.slider-wrapper {
  position: relative;
}

.products-track {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 4px;
}
.products-track::-webkit-scrollbar { display: none; }

.slider-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  box-shadow: var(--shadow);
  transition: background var(--transition), border-color var(--transition);
  color: var(--text);
}
.slider-arrow:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
.slider-arrow.left  { left: -20px; }
.slider-arrow.right { right: -20px; }

@media (max-width: 768px) {
  .slider-arrow { display: none; }
  .products-track { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
}
</style>

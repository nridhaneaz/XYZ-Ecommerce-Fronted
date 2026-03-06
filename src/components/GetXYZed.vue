<template>
  <section class="getxyzed-section section-gap">
    <div class="container">
      <div class="getxyzed-header">
        <h2 class="section-title">#GETXYZED</h2>
        <p class="getxyzed-sub">Real people. Real style. Tag us to be featured.</p>
      </div>

      <div class="influencer-track" ref="trackRef">
        <div
          v-for="card in influencerCards"
          :key="card.id"
          class="influencer-card"
          @mouseenter="hoveredCard = card.id"
          @mouseleave="hoveredCard = null"
        >
          <img :src="card.img" :alt="card.user" loading="lazy" />
          <transition name="fade-up">
            <div v-if="hoveredCard === card.id" class="card-overlay">
              <p class="influencer-user">@{{ card.user }}</p>
              <p class="influencer-product">{{ card.productName }}</p>
              <a :href="card.productHref" class="btn-accent influencer-btn">Shop Now</a>
            </div>
          </transition>
        </div>
      </div>

      <div class="getxyzed-cta">
        <a href="https://instagram.com" target="_blank" rel="noopener" class="btn-outline ig-btn">
          <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          Follow @XYZWorld
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { influencerCards } from '../data/products.js'

const hoveredCard = ref(null)
const trackRef = ref(null)
</script>

<style scoped>
.getxyzed-section { background: var(--surface); }

.getxyzed-header { text-align: center; margin-bottom: 32px; }
.getxyzed-sub { color: var(--text-muted); font-size: .95rem; }

.influencer-track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.influencer-card {
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  aspect-ratio: 3/4;
  cursor: pointer;
}
.influencer-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .45s ease;
}
.influencer-card:hover img { transform: scale(1.05); }

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,.75) 50%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  padding: 16px;
  gap: 6px;
  color: #fff;
}
.influencer-user { font-size: .78rem; font-weight: 600; opacity: .85; }
.influencer-product { font-size: .85rem; font-weight: 700; line-height: 1.2; }
.influencer-btn { padding: 7px 16px; font-size: .8rem; margin-top: 4px; }

.getxyzed-cta {
  display: flex;
  justify-content: center;
  margin-top: 28px;
}
.ig-btn { gap: 8px; padding: 10px 28px; }

/* Transition */
.fade-up-enter-active { transition: all .25s ease; }
.fade-up-enter-from   { opacity: 0; transform: translateY(10px); }
.fade-up-leave-active { transition: all .15s ease; }
.fade-up-leave-to     { opacity: 0; }

@media (max-width: 768px) {
  .influencer-track {
    grid-template-columns: repeat(2, 1fr);
  }
  .influencer-track .influencer-card:last-child {
    grid-column: span 2;
  }
}
</style>

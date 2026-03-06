<template>
  <section class="vibe-section section-gap">
    <div class="container">
      <h2 class="section-title">Shop by Vibe</h2>
      <div class="vibe-grid">
        <a
          v-for="item in vibeItems"
          :key="item.label"
          :href="item.href"
          class="vibe-card"
        >
          <div class="vibe-img-wrap">
            <img :src="item.img" :alt="item.label" loading="lazy" />
            <div class="vibe-overlay">
              <span class="vibe-label">{{ item.label }}</span>
              <span class="vibe-sub">{{ item.sub }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { vibeItems } from '../data/products.js'
</script>

<style scoped>
.vibe-section { background: #f0fdfb; }

.vibe-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
}

.vibe-card { display: block; border-radius: var(--radius); overflow: hidden; }

.vibe-img-wrap {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
}
.vibe-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s ease;
}
.vibe-card:hover .vibe-img-wrap img { transform: scale(1.07); }

.vibe-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,.65));
  color: #fff;
  padding: 24px 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.vibe-label {
  font-size: 1rem;
  font-weight: 700;
}
.vibe-sub {
  font-size: .75rem;
  opacity: .85;
}

@media (max-width: 768px) {
  .vibe-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .vibe-grid .vibe-card:last-child {
    grid-column: span 2;
  }
}
</style>

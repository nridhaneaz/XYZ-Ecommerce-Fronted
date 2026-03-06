<template>
  <section class="section-gap">
    <div class="container">
      <h2 class="section-title">Shop by Category</h2>
      <div class="category-grid">
        <RouterLink
          v-for="cat in categories"
          :key="cat.name"
          :to="cat.href"
          class="category-card"
        >
          <div class="cat-img-wrap">
            <img :src="cat.img" :alt="cat.name" loading="lazy" />
          </div>
          <div class="cat-info">
            <span class="cat-name">{{ cat.name }}</span>
            <span class="cat-count">{{ cat.count }} Products →</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { categories } from '../data/products.js'
</script>

<style scoped>
.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.category-card {
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: transform var(--transition), box-shadow var(--transition);
  background: var(--surface);
}
.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0,0,0,.12);
}

.cat-img-wrap {
  aspect-ratio: 4/3;
  overflow: hidden;
}
.cat-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .5s ease;
}
.category-card:hover .cat-img-wrap img { transform: scale(1.05); }

.cat-info {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.cat-name {
  font-weight: 700;
  font-size: 1rem;
}
.cat-count {
  font-size: .82rem;
  color: var(--accent);
  font-weight: 600;
}

@media (max-width: 768px) {
  .category-grid { grid-template-columns: 1fr; gap: 14px; }
}
@media (min-width: 769px) and (max-width: 1024px) {
  .category-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>

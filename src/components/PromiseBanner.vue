<template>
  <section class="promise-section">
    <div class="container">
      <div class="promise-grid">
        <div v-for="(item, i) in promises" :key="item.title" class="promise-item">
          <div class="promise-icon" v-html="item.icon"></div>
          <div class="promise-text">
            <strong>{{ item.title }}</strong>
            <span>{{ item.sub }}</span>
          </div>
          <div v-if="i < promises.length - 1" class="promise-divider"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { promises } from '../data/products.js'
</script>

<style scoped>
.promise-section {
  background: #111;
  padding: 0;
  border-top: 1px solid #222;
  border-bottom: 1px solid #222;
}

.promise-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  position: relative;
}

.promise-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 28px 24px;
  position: relative;
  transition: background .2s;
}
.promise-item:hover {
  background: #1a1a1a;
}

.promise-divider {
  position: absolute;
  right: 0;
  top: 20%;
  height: 60%;
  width: 1px;
  background: #333;
}

.promise-icon {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 0 0 4px rgba(255,255,255,.06);
}

.promise-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.promise-text strong {
  font-size: .97rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: .01em;
}
.promise-text span {
  font-size: .78rem;
  color: #888;
  line-height: 1.4;
}

@media (max-width: 900px) {
  .promise-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .promise-item:nth-child(2) .promise-divider {
    display: none;
  }
}
@media (max-width: 500px) {
  .promise-grid {
    grid-template-columns: 1fr;
  }
  .promise-divider { display: none; }
  .promise-item {
    padding: 20px 16px;
    border-bottom: 1px solid #222;
  }
  .promise-item:last-child { border-bottom: none; }
}
</style>

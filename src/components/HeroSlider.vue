<template>
  <section class="hero">
    <div class="slider" :style="{ transform: `translateX(-${current * 100}%)` }">
      <div v-for="(slide, i) in heroSlides" :key="i" class="slide">
        <picture>
          <source :srcset="slide.desktopImg" media="(min-width: 769px)" />
          <img :src="slide.mobileImg" :alt="slide.alt" loading="lazy" />
        </picture>
      </div>
    </div>

    <!-- Arrows -->
    <button class="arrow arrow-prev" @click="prev" aria-label="Previous">
      <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
    </button>
    <button class="arrow arrow-next" @click="next" aria-label="Next">
      <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    </button>

    <!-- Dots -->
    <div class="dots">
      <button
        v-for="(_, i) in heroSlides"
        :key="i"
        class="dot"
        :class="{ active: i === current }"
        @click="goTo(i)"
        :aria-label="`Slide ${i + 1}`"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { heroSlides } from '../data/products.js'

const current = ref(0)
let timer = null

function next() {
  current.value = (current.value + 1) % heroSlides.length
  resetTimer()
}
function prev() {
  current.value = (current.value - 1 + heroSlides.length) % heroSlides.length
  resetTimer()
}
function goTo(i) {
  current.value = i
  resetTimer()
}
function resetTimer() {
  clearInterval(timer)
  timer = setInterval(next, 5000)
}

onMounted(() => { timer = setInterval(next, 5000) })
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  background: #111;
  max-height: 92vh;
}

/* Track */
.slider {
  display: flex;
  transition: transform .55s cubic-bezier(.4, 0, .2, 1);
}

/* Slide */
.slide {
  min-width: 100%;
  position: relative;
}
.slide img {
  width: 100%;
  object-fit: cover;
  max-height: 92vh;
}


/* Arrows */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,.18);
  backdrop-filter: blur(6px);
  color: #fff;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background var(--transition);
}
.arrow:hover { background: rgba(255,255,255,.35); }
.arrow-prev { left: 16px; }
.arrow-next { right: 16px; }

/* Dots */
.dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,.5);
  transition: background var(--transition), width var(--transition);
}
.dot.active {
  background: #fff;
  width: 24px;
  border-radius: 4px;
}

@media (max-width: 768px) {
  .slide-content {
    font-size: .85rem;
    max-width: calc(100% - 32px);
    left: 50% !important;
    right: auto !important;
    text-align: center !important;
    transform: translate(-50%, -50%);
  }
  .slide-heading { font-size: 1.2rem; }
  .arrow { width: 36px; height: 36px; }
}
</style>

<template>
  <section class="marquee-section">
    <p class="marquee-label">Official Partners</p>
    <div class="marquee-track-wrapper" ref="wrapper">
      <div class="marquee-track" ref="track">
        <div v-for="(p, i) in doubled" :key="i" class="partner-item">
          <img :src="p.img" :alt="p.name" loading="lazy" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { partners } from '../data/products.js'

// Duplicate for seamless loop
const doubled = computed(() => [...partners, ...partners])

const track = ref(null)
let raf = null
let pos = 0

function animate() {
  if (!track.value) return
  pos -= 0.6
  const half = track.value.scrollWidth / 2
  if (Math.abs(pos) >= half) pos = 0
  track.value.style.transform = `translateX(${pos}px)`
  raf = requestAnimationFrame(animate)
}

onMounted(() => { raf = requestAnimationFrame(animate) })
onUnmounted(() => cancelAnimationFrame(raf))
</script>

<style scoped>
.marquee-section {
  padding: 28px 0;
  background: var(--surface);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}
.marquee-label {
  text-align: center;
  font-size: .75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--text-muted);
  margin-bottom: 18px;
}
.marquee-track-wrapper { overflow: hidden; }
.marquee-track {
  display: flex;
  align-items: center;
  gap: 56px;
  width: max-content;
  will-change: transform;
}
.partner-item img {
  height: 36px;
  width: auto;
  filter: grayscale(100%) opacity(.55);
  transition: filter var(--transition);
}
.partner-item:hover img { filter: none; }
</style>

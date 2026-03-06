<template>
  <div class="product-detail">

    <!-- ── Breadcrumb ── -->
    <nav class="breadcrumb container">
      <RouterLink to="/">Home</RouterLink>
      <span>›</span>
      <RouterLink to="/collections/audio">Audio</RouterLink>
      <span>›</span>
      <span>{{ product.name }}</span>
    </nav>

    <!-- ── Main Product Section ── -->
    <section class="product-main container">

      <!-- Gallery -->
      <div class="gallery">
        <div class="gallery-main">
          <img :src="activeImg" :alt="product.name" class="gallery-main-img" />
          <span v-if="product.badge" class="gallery-badge">{{ product.badge }}</span>
        </div>
        <div class="gallery-thumbs">
          <img
            v-for="(img, i) in product.gallery"
            :key="i"
            :src="img"
            :class="['thumb', { active: activeImg === img }]"
            @click="activeImg = img"
            :alt="`thumb-${i}`"
          />
        </div>
      </div>

      <!-- Product Info -->
      <div class="product-info">

        <!-- Offer badge -->
        <div class="offer-badge">
          🏷️ Get <strong>5% OFF</strong> on purchase of 2 or more items
        </div>

        <!-- Title -->
        <h1 class="product-title">{{ product.name }}</h1>

        <!-- Tagline -->
        <p class="product-tagline">{{ product.tagline }}</p>

        <!-- Rating -->
        <div class="product-rating">
          <span class="stars">
            <span v-for="n in 5" :key="n" :class="['star', { filled: n <= Math.round(product.rating) }]">★</span>
          </span>
          <span class="rating-value">{{ product.rating.toFixed(1) }}</span>
          <span class="rating-count">({{ product.reviews }} reviews)</span>
        </div>

        <!-- Price -->
        <div class="product-price">
          <span class="price-sale">৳ {{ product.price.toLocaleString() }}.00</span>
          <span class="price-original">৳ {{ product.originalPrice.toLocaleString() }}.00</span>
          <span class="price-discount">
            {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% off
          </span>
        </div>

        <!-- Color options -->
        <div class="color-options">
          <p class="option-label">Color: <strong>{{ selectedColor }}</strong></p>
          <div class="color-swatches">
            <button
              v-for="c in product.colors"
              :key="c.name"
              :class="['swatch', { active: selectedColor === c.name, soldout: c.soldOut }]"
              :style="{ backgroundColor: c.hex }"
              :title="c.name"
              @click="!c.soldOut && selectColor(c)"
            >
              <span v-if="c.soldOut" class="swatch-x">✕</span>
            </button>
          </div>
        </div>

        <!-- Volume Discount -->
        <div class="volume-discount">
          <button
            v-for="tier in volumeTiers"
            :key="tier.qty"
            :class="['vol-tier', { active: selectedQtyTier === tier.qty }]"
            @click="selectedQtyTier = tier.qty; quantity = tier.qty"
          >
            <span class="vol-tag" v-if="tier.tag">{{ tier.tag }}</span>
            <span class="vol-name">{{ tier.label }}</span>
            <span class="vol-qty">Qty: {{ tier.qty }}</span>
            <span class="vol-price">৳ {{ tier.unitPrice.toLocaleString() }}/each</span>
            <span v-if="tier.savings" class="vol-save">Save ৳{{ tier.savings }}</span>
          </button>
        </div>

        <!-- Quantity Selector -->
        <div class="qty-row">
          <label class="option-label">Quantity</label>
          <div class="qty-control">
            <button @click="quantity = Math.max(1, quantity - 1)">−</button>
            <span>{{ quantity }}</span>
            <button @click="quantity++">+</button>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div class="cta-buttons">
          <button class="btn-cart" @click="addToCart">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Add to Cart
          </button>
          <button class="btn-buy">Buy it Now</button>
        </div>

        <!-- Trust Badges -->
        <div class="trust-badges">
          <div class="trust-item" v-for="b in trustBadges" :key="b.label">
            <span class="trust-icon">{{ b.icon }}</span>
            <div>
              <p class="trust-label">{{ b.label }}</p>
              <p class="trust-sub">{{ b.sub }}</p>
            </div>
          </div>
        </div>

        <!-- Call Us -->
        <div class="call-block">
          <span class="call-icon">📞</span>
          <div>
            <p class="call-label">Call us</p>
            <a href="tel:+8809647064321" class="call-number">+880 9647-064321</a>
          </div>
        </div>

      </div>
    </section>

    <!-- ── Sticky Tab Nav ── -->
    <div class="sticky-tabs" ref="stickyTabsEl">
      <div class="container tabs-inner">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['tab-btn', { active: activeTab === tab.id }]"
          @click="scrollToSection(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- ── Overview Section ── -->
    <section id="overview" class="overview-section container">

      <!-- USP Accordion -->
      <div class="usp-grid">
        <div class="usp-card" v-for="usp in usps" :key="usp.title">
          <span class="usp-emoji">{{ usp.icon }}</span>
          <h4 class="usp-title">{{ usp.title }}</h4>
          <p class="usp-desc">{{ usp.desc }}</p>
        </div>
      </div>

      <!-- Specs Accordion -->
      <div class="specs-accordion">
        <button
          v-for="group in specsGroups"
          :key="group.title"
          class="spec-row"
          @click="toggleSpec(group.title)"
        >
          <span class="spec-label">{{ group.title }}</span>
          <span class="spec-value">{{ group.value }}</span>
          <span class="spec-arrow">{{ openSpecs[group.title] ? '▲' : '▼' }}</span>
        </button>
      </div>

      <!-- Description Image -->
      <div class="desc-image">
        <img :src="product.featureImg" :alt="product.name + ' feature'" class="desc-img" />
      </div>

      <!-- Manual Download -->
      <div class="manual-card">
        <div class="manual-info">
          <span class="manual-icon">📄</span>
          <div>
            <p class="manual-title">User Manual</p>
            <p class="manual-sub">XYZ PRIME PRO — complete guide</p>
          </div>
        </div>
        <a href="#" class="btn-download">Download PDF ↓</a>
      </div>

    </section>

    <!-- ── FAQ Section ── -->
    <section id="faq" class="faq-section">
      <div class="container">
        <h2 class="section-heading">Frequently Asked Questions</h2>
        <div class="faq-list">
          <div
            v-for="faq in faqs"
            :key="faq.q"
            class="faq-item"
          >
            <button class="faq-q" @click="toggleFaq(faq.q)">
              {{ faq.q }}
              <span class="faq-arrow">{{ openFaqs[faq.q] ? '−' : '+' }}</span>
            </button>
            <transition name="expand">
              <div v-if="openFaqs[faq.q]" class="faq-a">{{ faq.a }}</div>
            </transition>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Reviews Section ── -->
    <section id="reviews" class="reviews-section">
      <div class="container">
        <h2 class="section-heading">Customer Reviews</h2>
        <div class="reviews-summary">
          <div class="summary-score">
            <span class="big-rating">{{ product.rating.toFixed(1) }}</span>
            <div class="summary-stars">
              <span v-for="n in 5" :key="n" :class="['star', { filled: n <= Math.round(product.rating) }]">★</span>
            </div>
            <span class="summary-count">Based on {{ product.reviews }} reviews</span>
          </div>
          <div class="rating-bars">
            <div class="bar-row" v-for="row in ratingBars" :key="row.label">
              <span class="bar-label">{{ row.label }} ★</span>
              <div class="bar-track"><div class="bar-fill" :style="{ width: row.pct + '%' }"></div></div>
              <span class="bar-pct">{{ row.pct }}%</span>
            </div>
          </div>
        </div>

        <div class="reviews-list">
          <div class="review-card" v-for="review in sampleReviews" :key="review.name">
            <div class="review-header">
              <div class="reviewer-avatar">{{ review.name[0] }}</div>
              <div>
                <p class="reviewer-name">{{ review.name }}</p>
                <div class="review-stars">
                  <span v-for="n in 5" :key="n" :class="['star', { filled: n <= review.rating }]">★</span>
                </div>
              </div>
              <span class="review-date">{{ review.date }}</span>
            </div>
            <p class="review-body">{{ review.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Related Products ── -->
    <section class="related-section">
      <div class="container">
        <h2 class="section-heading">You May Also Like</h2>
        <div class="related-grid">
          <RouterLink
            v-for="p in relatedProducts"
            :key="p.id"
            :to="`/products/${p.slug}`"
            class="related-card"
          >
            <div class="related-img-wrap">
              <img :src="p.img" :alt="p.name" class="related-img" />
              <span v-if="p.badge" class="related-badge">{{ p.badge }}</span>
            </div>
            <p class="related-name">{{ p.name }}</p>
            <p class="related-price">
              <span class="price-sale">৳ {{ p.price.toLocaleString() }}</span>
              <span class="price-original">৳ {{ p.originalPrice.toLocaleString() }}</span>
            </p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ── Sticky Mobile Cart Bar ── -->
    <div class="sticky-mobile-bar">
      <div class="sticky-price">
        <span class="sticky-sale">৳ {{ product.price.toLocaleString() }}</span>
        <span class="sticky-orig">৳ {{ product.originalPrice.toLocaleString() }}</span>
      </div>
      <button class="sticky-cart-btn" @click="addToCart">Add to Cart</button>
      <button class="sticky-buy-btn">Buy Now</button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { audioProducts, productDetailMap } from '../data/products.js'
import { useCart } from '../composables/useCart.js'

const { addToCart: cartAdd } = useCart()
const route = useRoute()
const router = useRouter()

// ── Product data — resolved from route slug ───────────────────────────────────
// Falls back to the Lavender variant for any unrecognised slug
const _fallback = productDetailMap['xyz-prime-pro-lavender']
const product = computed(() => productDetailMap[route.params.slug] ?? _fallback)

// ── Reactive state ────────────────────────────────────────────────────────────
const activeImg = ref(product.value.gallery[0])
const selectedColor = ref(product.value.currentColor)

// Reset gallery & selected swatch whenever the user navigates to another variant
watch(() => route.params.slug, () => {
  activeImg.value = product.value.gallery[0]
  selectedColor.value = product.value.currentColor
})
const quantity = ref(1)
const selectedQtyTier = ref(1)
const activeTab = ref('overview')
const openSpecs = ref({})
const openFaqs = ref({})
const stickyTabsEl = ref(null)

// ── Volume tiers ──────────────────────────────────────────────────────────────
const volumeTiers = [
  { qty: 1, label: 'Single', unitPrice: 2900, tag: null, savings: null },
  { qty: 2, label: 'Duo', unitPrice: 2755, tag: 'Most Popular', savings: 290 },
  { qty: 3, label: 'Trio', unitPrice: 2610, tag: 'Best Value', savings: 870 },
]

// ── Trust badges ──────────────────────────────────────────────────────────────
const trustBadges = [
  { icon: '🛡️', label: '6 Months Warranty', sub: 'Hassle-free coverage' },
  { icon: '🚚', label: 'Fast Shipping', sub: 'Delivered in 2-3 days' },
  { icon: '💵', label: 'Cash on Delivery', sub: 'Pay when you receive' },
  { icon: '😊', label: '50,000+ Customers', sub: 'Trust XYZ World' },
]

// ── Tabs ──────────────────────────────────────────────────────────────────────
const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'faq', label: 'FAQ' },
  { id: 'reviews', label: 'Reviews' },
]

// ── USPs ──────────────────────────────────────────────────────────────────────
const usps = [
  { icon: '🔋', title: '100Hr Battery Life', desc: 'Up to 100 hours total playtime with the charging case.' },
  { icon: '🎵', title: 'Deep Bass Sound', desc: 'Custom 13mm drivers deliver rich, immersive bass.' },
  { icon: '🎙️', title: '4 Built-in Mics', desc: 'Crystal clear calls in any environment.' },
  { icon: '🔇', title: 'ENC Noise Cancel', desc: 'Environmental Noise Cancellation for clear voice pickup.' },
  { icon: '🎮', title: 'Gaming Mode', desc: 'Ultra-low 55ms latency for lag-free gaming.' },
  { icon: '💧', title: 'IPX5 Waterproof', desc: 'Sweat and splash resistant for workouts and rain.' },
]

// ── Specs ─────────────────────────────────────────────────────────────────────
const specsGroups = [
  { title: 'Sound', value: '13mm Dynamic Driver / AAC Codec' },
  { title: 'Battery', value: 'Buds: 40mAh | Case: 400mAh (100hr total)' },
  { title: 'Charging', value: 'USB-C, 1.5hr full charge' },
  { title: 'Noise Cancellation', value: 'ENC (Environmental Noise Cancellation)' },
  { title: 'Gaming Mode', value: '55ms ultra-low latency' },
  { title: 'Water Resistance', value: 'IPX5' },
  { title: 'Connectivity', value: 'Bluetooth 5.3, 10m range' },
  { title: 'Added Features', value: 'Touch control, Voice assistant, Auto-pair' },
]

// ── FAQs ──────────────────────────────────────────────────────────────────────
const faqs = [
  { q: 'What is in the box?', a: '1x XYZ PRIME PRO Earbuds, 1x Charging Case, 1x USB-C Cable, 3x Ear Tips (S/M/L), 1x User Manual.' },
  { q: 'Is it compatible with all devices?', a: 'Yes! It connects via Bluetooth 5.3 and is compatible with Android, iOS, Windows and macOS devices.' },
  { q: 'How to place an order?', a: 'Simply choose your color, quantity, and click "Add to Cart" or "Buy it Now". We accept Cash on Delivery and bKash.' },
  { q: 'What is the warranty policy?', a: 'XYZ PRIME PRO comes with 6 months manufacturer warranty covering hardware defects.' },
  { q: 'Can I return the product?', a: 'Yes, we offer a 7-day easy return policy on unused and sealed products.' },
]

// ── Sample Reviews ────────────────────────────────────────────────────────────
const sampleReviews = [
  { name: 'Tanvir H.', rating: 5, date: 'June 2025', body: 'Absolutely love these earbuds! The bass is incredible and battery life is beyond expectations. The Lavender color looks stunning.' },
  { name: 'Priya S.', rating: 5, date: 'May 2025', body: 'Gaming mode is a game-changer (pun intended). Zero noticeable lag. Build quality feels very premium for the price.' },
  { name: 'Rahim K.', rating: 4, date: 'April 2025', body: 'Great sound and comfortable fit. Delivery was fast. Mic quality could be slightly better but overall very satisfied.' },
]

const ratingBars = [
  { label: '5', pct: 75 },
  { label: '4', pct: 20 },
  { label: '3', pct: 5 },
  { label: '2', pct: 0 },
  { label: '1', pct: 0 },
]

// ── Related Products ──────────────────────────────────────────────────────────
const relatedProducts = computed(() =>
  audioProducts
    .filter(p => p.id !== product.value.id)
    .slice(0, 4)
    .map(p => ({
      ...p,
      slug: p.slug.replace('/products/', ''),
    }))
)

// ── Methods ───────────────────────────────────────────────────────────────────
function selectColor(c) {
  selectedColor.value = c.name
  router.push(c.slug)
}

function toggleSpec(title) {
  openSpecs.value[title] = !openSpecs.value[title]
}

function toggleFaq(q) {
  openFaqs.value[q] = !openFaqs.value[q]
}

function scrollToSection(id) {
  activeTab.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function addToCart() {
  for (let i = 0; i < quantity.value; i++) {
    cartAdd({
      id: product.value.id,
      name: product.value.name,
      price: product.value.price,
      img: activeImg.value,
    })
  }
}

// Highlight active tab on scroll
function onScroll() {
  for (const t of [...tabs].reverse()) {
    const el = document.getElementById(t.id)
    if (el && window.scrollY >= el.offsetTop - 120) {
      activeTab.value = t.id
      break
    }
  }
}
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
/* ── Design Tokens ──────────────────────────────────────────────── */
:root {
  --primary:       #7C5CFC;
  --primary-dark:  #5B3FD9;
  --primary-light: #EDE9FE;
  --accent:        #A78BFA;
  --dark:          #1A1035;
  --text:          #2D2048;
  --muted:         #6B5E8E;
  --surface:       #F7F5FF;
  --border:        #DDD6FE;
  --sale:          #9333EA;
  --buy-btn:       #1A1035;
  --star:          #F59E0B;
}

/* ── Layout ─────────────────────────────────────────────────────── */
.product-detail { font-family: inherit; color: var(--text, #2D2048); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 1.25rem; }

/* ── Breadcrumb ─────────────────────────────────────────────────── */
.breadcrumb {
  display: flex; align-items: center; gap: .5rem;
  padding: 1rem 1.25rem; font-size: .85rem; color: #888;
}
.breadcrumb a { color: #7C5CFC; text-decoration: none; }
.breadcrumb a:hover { text-decoration: underline; }

/* ── Product Main ───────────────────────────────────────────────── */
.product-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  padding: 1.5rem 1.25rem 3rem;
}

/* Gallery */
.gallery { display: flex; flex-direction: column; gap: 1rem; }
.gallery-main { position: relative; border-radius: 16px; overflow: hidden; background: #F7F5FF; }
.gallery-main-img { width: 100%; aspect-ratio: 1; object-fit: contain; padding: 1.5rem; display: block; }
.gallery-badge {
  position: absolute; top: 1rem; left: 1rem;
  background: #9333EA; color: #fff;
  font-size: .75rem; font-weight: 700; padding: .25rem .65rem;
  border-radius: 20px; text-transform: uppercase; letter-spacing: .05em;
}
.gallery-thumbs { display: flex; gap: .6rem; flex-wrap: wrap; }
.thumb {
  width: 70px; height: 70px; object-fit: contain;
  border: 2px solid var(--border, #DDD6FE);
  border-radius: 10px; cursor: pointer; padding: .3rem;
  background: #fff; transition: border-color .2s;
}
.thumb.active { border-color: #7C5CFC; }
.thumb:hover { border-color: #A78BFA; }

/* Info */
.product-info { display: flex; flex-direction: column; gap: 1.2rem; }
.offer-badge {
  background: #EDE9FE; color: #5B3FD9;
  font-size: .82rem; padding: .5rem .9rem; border-radius: 8px;
  border: 1px solid #DDD6FE; display: inline-block;
}
.product-title { font-size: 1.75rem; font-weight: 800; color: #1A1035; line-height: 1.2; margin: 0; }
.product-tagline { font-size: .95rem; color: var(--muted, #6B5E8E); margin: 0; }

/* Rating */
.product-rating { display: flex; align-items: center; gap: .5rem; font-size: .9rem; }
.stars { display: flex; }
.star { color: #DDD6FE; font-size: 1.1rem; }
.star.filled { color: #F59E0B; }
.rating-value { font-weight: 700; color: #1A1035; }
.rating-count { color: #999; }

/* Price */
.product-price { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap; }
.price-sale { font-size: 1.7rem; font-weight: 800; color: #7C5CFC; }
.price-original { font-size: 1.1rem; color: #aaa; text-decoration: line-through; }
.price-discount {
  background: #EDE9FE; color: #5B3FD9;
  font-size: .78rem; font-weight: 700;
  padding: .2rem .55rem; border-radius: 20px;
}

/* Color Swatches */
.option-label { font-size: .88rem; font-weight: 600; color: #1A1035; margin: 0 0 .4rem; }
.color-swatches { display: flex; gap: .6rem; flex-wrap: wrap; }
.swatch {
  width: 32px; height: 32px; border-radius: 50%;
  border: 3px solid transparent; cursor: pointer;
  position: relative; transition: all .2s;
  box-shadow: 0 1px 4px rgba(0,0,0,.15);
}
.swatch.active { border-color: #7C5CFC; outline: 2px solid #7C5CFC; outline-offset: 2px; }
.swatch.soldout { opacity: .45; cursor: not-allowed; }
.swatch-x {
  position: absolute; inset: 0; display: flex;
  align-items: center; justify-content: center;
  font-size: .75rem; color: #fff; font-weight: 700;
}

/* Volume discount */
.volume-discount { display: flex; gap: .75rem; flex-wrap: wrap; }
.vol-tier {
  flex: 1; min-width: 100px; padding: .75rem .85rem; border-radius: 12px;
  border: 2px solid var(--border, #DDD6FE);
  background: #fff; cursor: pointer; text-align: left;
  display: flex; flex-direction: column; gap: .2rem;
  transition: all .2s; position: relative;
}
.vol-tier.active { border-color: #7C5CFC; background: #EDE9FE; }
.vol-tier:hover { border-color: #A78BFA; }
.vol-tag {
  position: absolute; top: -.6rem; left: 50%; transform: translateX(-50%);
  background: #7C5CFC; color: #fff;
  font-size: .65rem; font-weight: 700; padding: .1rem .45rem;
  border-radius: 10px; white-space: nowrap;
}
.vol-name { font-weight: 700; font-size: .9rem; color: #1A1035; }
.vol-qty { font-size: .78rem; color: #888; }
.vol-price { font-size: .85rem; font-weight: 600; color: #7C5CFC; }
.vol-save { font-size: .75rem; color: #9333EA; font-weight: 600; }

/* Qty */
.qty-row { display: flex; align-items: center; gap: 1rem; }
.qty-control {
  display: flex; align-items: center;
  border: 2px solid var(--border, #DDD6FE); border-radius: 10px; overflow: hidden;
}
.qty-control button {
  width: 38px; height: 38px; background: #F7F5FF;
  border: none; font-size: 1.2rem; cursor: pointer; color: #5B3FD9;
  transition: background .2s;
}
.qty-control button:hover { background: #EDE9FE; }
.qty-control span { padding: 0 1rem; font-weight: 700; min-width: 32px; text-align: center; }

/* CTA */
.cta-buttons { display: flex; gap: .85rem; flex-wrap: wrap; }
.btn-cart {
  flex: 1; padding: .9rem 1.5rem;
  background: #7C5CFC; color: #fff;
  border: none; border-radius: 12px;
  font-size: 1rem; font-weight: 700;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: .5rem;
  transition: background .2s, transform .1s;
}
.btn-cart:hover { background: #5B3FD9; }
.btn-cart:active { transform: scale(.98); }
.btn-buy {
  flex: 1; padding: .9rem 1.5rem;
  background: #1A1035; color: #fff;
  border: none; border-radius: 12px;
  font-size: 1rem; font-weight: 700; cursor: pointer;
  transition: background .2s;
}
.btn-buy:hover { background: #2D2048; }

/* Trust badges */
.trust-badges {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: .75rem;
  padding: 1rem; background: #F7F5FF; border-radius: 14px;
  border: 1px solid #DDD6FE;
}
.trust-item { display: flex; align-items: flex-start; gap: .6rem; }
.trust-icon { font-size: 1.5rem; }
.trust-label { font-size: .85rem; font-weight: 700; color: #1A1035; margin: 0; }
.trust-sub { font-size: .75rem; color: #888; margin: 0; }

/* Call block */
.call-block {
  display: flex; align-items: center; gap: .75rem;
  padding: .85rem 1rem; background: #EDE9FE;
  border: 1px solid #DDD6FE; border-radius: 12px;
}
.call-icon { font-size: 1.4rem; }
.call-label { font-size: .78rem; color: #888; margin: 0; }
.call-number { font-size: 1rem; font-weight: 700; color: #5B3FD9; text-decoration: none; }
.call-number:hover { text-decoration: underline; }

/* ── Sticky Tabs ────────────────────────────────────────────────── */
.sticky-tabs {
  position: sticky; top: 0; z-index: 50;
  background: #fff; border-bottom: 1px solid #DDD6FE;
  box-shadow: 0 2px 8px rgba(124,92,252,.07);
}
.tabs-inner { display: flex; gap: 0; }
.tab-btn {
  padding: .9rem 1.75rem; background: none; border: none;
  font-size: .95rem; font-weight: 600; color: #888; cursor: pointer;
  border-bottom: 3px solid transparent; transition: all .2s;
}
.tab-btn.active { color: #7C5CFC; border-bottom-color: #7C5CFC; }
.tab-btn:hover { color: #5B3FD9; }

/* ── Overview ───────────────────────────────────────────────────── */
.overview-section { padding: 3rem 1.25rem 2rem; display: flex; flex-direction: column; gap: 3rem; }

/* USP grid */
.usp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}
.usp-card {
  background: #F7F5FF; border: 1px solid #DDD6FE;
  border-radius: 16px; padding: 1.5rem;
  display: flex; flex-direction: column; gap: .5rem;
  transition: box-shadow .2s;
}
.usp-card:hover { box-shadow: 0 4px 20px rgba(124,92,252,.12); }
.usp-emoji { font-size: 2rem; }
.usp-title { font-size: .95rem; font-weight: 700; color: #1A1035; margin: 0; }
.usp-desc { font-size: .83rem; color: #6B5E8E; margin: 0; line-height: 1.5; }

/* Specs accordion */
.specs-accordion { border: 1px solid #DDD6FE; border-radius: 16px; overflow: hidden; }
.spec-row {
  width: 100%; display: flex; align-items: center; gap: 1rem;
  padding: .9rem 1.25rem; background: #fff;
  border: none; border-bottom: 1px solid #EDE9FE;
  cursor: pointer; text-align: left; transition: background .15s;
}
.spec-row:last-child { border-bottom: none; }
.spec-row:hover { background: #F7F5FF; }
.spec-label { font-weight: 700; font-size: .9rem; color: #1A1035; min-width: 180px; }
.spec-value { flex: 1; font-size: .88rem; color: #6B5E8E; }
.spec-arrow { font-size: .7rem; color: #A78BFA; margin-left: auto; }

/* Description image */
.desc-image { border-radius: 16px; overflow: hidden; background: #F7F5FF; min-height: 120px; }
.desc-img { width: 100%; display: block; }
.desc-image--blacked { background: #000; }
.desc-blackout {
  width: 100%; aspect-ratio: 16/7;
  background: #000;
  display: flex; align-items: center; justify-content: center;
}
.desc-blackout-label {
  color: #333; font-size: .8rem; letter-spacing: .1em;
  text-transform: uppercase; user-select: none;
}

/* Manual card */
.manual-card {
  display: flex; align-items: center; justify-content: space-between;
  padding: 1.25rem 1.5rem; background: #EDE9FE;
  border: 1px solid #DDD6FE; border-radius: 14px; gap: 1rem; flex-wrap: wrap;
}
.manual-info { display: flex; align-items: center; gap: .9rem; }
.manual-icon { font-size: 2rem; }
.manual-title { font-size: 1rem; font-weight: 700; color: #1A1035; margin: 0; }
.manual-sub { font-size: .8rem; color: #888; margin: 0; }
.btn-download {
  padding: .65rem 1.35rem; background: #7C5CFC; color: #fff;
  border: none; border-radius: 10px; font-size: .88rem; font-weight: 700;
  cursor: pointer; text-decoration: none; transition: background .2s;
}
.btn-download:hover { background: #5B3FD9; }

/* ── FAQ ────────────────────────────────────────────────────────── */
.faq-section { padding: 3rem 0; background: #F7F5FF; }
.section-heading {
  font-size: 1.6rem; font-weight: 800; color: #1A1035; margin: 0 0 2rem;
  text-align: center;
}
.faq-list { display: flex; flex-direction: column; gap: .5rem; max-width: 700px; margin: 0 auto; }
.faq-item { border: 1px solid #DDD6FE; border-radius: 12px; overflow: hidden; background: #fff; }
.faq-q {
  width: 100%; display: flex; justify-content: space-between; align-items: center;
  padding: 1rem 1.25rem; background: none; border: none;
  font-size: .95rem; font-weight: 600; color: #1A1035; cursor: pointer;
  gap: 1rem;
}
.faq-q:hover { background: #F7F5FF; }
.faq-arrow { color: #7C5CFC; font-size: 1.2rem; font-weight: 900; flex-shrink: 0; }
.faq-a { padding: 0 1.25rem 1rem; font-size: .9rem; color: #6B5E8E; line-height: 1.65; }
.expand-enter-active, .expand-leave-active { transition: all .25s ease; overflow: hidden; }
.expand-enter-from, .expand-leave-to { max-height: 0; opacity: 0; padding: 0 1.25rem; }
.expand-enter-to, .expand-leave-from { max-height: 300px; opacity: 1; }

/* ── Reviews ────────────────────────────────────────────────────── */
.reviews-section { padding: 3rem 0; }
.reviews-summary {
  display: flex; gap: 2rem; align-items: flex-start;
  padding: 1.75rem; background: #F7F5FF;
  border: 1px solid #DDD6FE; border-radius: 16px; margin-bottom: 2rem;
  flex-wrap: wrap;
}
.summary-score { text-align: center; min-width: 120px; }
.big-rating { font-size: 3.5rem; font-weight: 900; color: #5B3FD9; display: block; line-height: 1; }
.summary-stars { display: flex; justify-content: center; gap: .1rem; margin: .35rem 0; }
.summary-count { font-size: .8rem; color: #888; }
.rating-bars { flex: 1; display: flex; flex-direction: column; gap: .5rem; min-width: 200px; }
.bar-row { display: flex; align-items: center; gap: .75rem; font-size: .82rem; color: #888; }
.bar-label { min-width: 14px; text-align: right; }
.bar-track { flex: 1; height: 8px; background: #DDD6FE; border-radius: 4px; overflow: hidden; }
.bar-fill { height: 100%; background: #7C5CFC; border-radius: 4px; transition: width .4s ease; }
.bar-pct { min-width: 36px; }
.reviews-list { display: flex; flex-direction: column; gap: 1.25rem; }
.review-card { padding: 1.25rem; border: 1px solid #DDD6FE; border-radius: 14px; background: #fff; }
.review-header { display: flex; align-items: center; gap: .9rem; margin-bottom: .75rem; }
.reviewer-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, #7C5CFC, #9333EA);
  color: #fff; font-weight: 700; font-size: 1.1rem;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.reviewer-name { font-weight: 700; color: #1A1035; font-size: .9rem; margin: 0; }
.review-stars { display: flex; gap: .1rem; }
.review-date { margin-left: auto; font-size: .78rem; color: #aaa; }
.review-body { font-size: .88rem; color: #6B5E8E; line-height: 1.6; margin: 0; }

/* ── Related Products ───────────────────────────────────────────── */
.related-section { padding: 3rem 0; background: #F7F5FF; }
.related-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
.related-card { text-decoration: none; color: var(--text, #2D2048); display: flex; flex-direction: column; gap: .6rem; }
.related-img-wrap { position: relative; background: #fff; border-radius: 14px; overflow: hidden; border: 1px solid #DDD6FE; }
.related-img { width: 100%; aspect-ratio: 1; object-fit: contain; padding: 1rem; display: block; transition: transform .25s; }
.related-card:hover .related-img { transform: scale(1.04); }
.related-badge {
  position: absolute; top: .65rem; left: .65rem;
  background: #9333EA; color: #fff;
  font-size: .7rem; font-weight: 700; padding: .15rem .5rem;
  border-radius: 20px;
}
.related-name { font-size: .88rem; font-weight: 600; color: #1A1035; }
.related-price { display: flex; gap: .5rem; align-items: center; font-size: .88rem; }
.related-price .price-sale { color: #7C5CFC; font-weight: 700; }
.related-price .price-original { color: #aaa; text-decoration: line-through; font-size: .8rem; }

/* ── Sticky Mobile Bar ──────────────────────────────────────────── */
.sticky-mobile-bar {
  display: none;
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
  background: #1A1035; color: #fff;
  padding: .75rem 1rem; gap: .75rem;
  align-items: center; box-shadow: 0 -4px 16px rgba(0,0,0,.25);
}
.sticky-price { display: flex; flex-direction: column; flex-shrink: 0; }
.sticky-sale { font-size: 1rem; font-weight: 800; color: #A78BFA; }
.sticky-orig { font-size: .75rem; color: #888; text-decoration: line-through; }
.sticky-cart-btn {
  flex: 1; padding: .7rem; background: #7C5CFC; color: #fff;
  border: none; border-radius: 10px; font-size: .9rem; font-weight: 700; cursor: pointer;
}
.sticky-buy-btn {
  flex: 1; padding: .7rem; background: #5B3FD9; color: #fff;
  border: none; border-radius: 10px; font-size: .9rem; font-weight: 700; cursor: pointer;
}

/* ── Responsive ─────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .product-main { grid-template-columns: 1fr; gap: 2rem; }
  .usp-grid { grid-template-columns: repeat(2, 1fr); }
  .related-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .product-title { font-size: 1.4rem; }
  .usp-grid { grid-template-columns: 1fr; }
  .trust-badges { grid-template-columns: repeat(2, 1fr); }
  .sticky-mobile-bar { display: flex; }
  .volume-discount { flex-direction: column; }
  .cta-buttons { flex-direction: column; }
  .tab-btn { padding: .75rem .9rem; font-size: .85rem; }
}
</style>

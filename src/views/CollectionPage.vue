<template>
  <div class="collection-page">
    <!-- Breadcrumb -->
    <nav class="breadcrumb container">
      <RouterLink to="/">Home</RouterLink>
      <span>›</span>
      <RouterLink to="/collections/all" v-if="collectionSlug !== 'all'">Collections</RouterLink>
      <span v-if="collectionSlug !== 'all'">›</span>
      <span>{{ collectionTitle }}</span>
    </nav>

    <!-- Collection Banner -->
    <div class="collection-banner container">
      <h1 class="collection-title">{{ collectionTitle }}</h1>
    </div>

    <!-- Shop Promo Banner Image -->
    <div v-if="collectionSlug === 'shop'" class="shop-promo-banner">
      <img
        src="https://cdn.shopify.com/s/files/1/0712/5250/8837/files/website-banner-valentines.webp?v=1770708913"
        alt="Shop Banner"
        class="shop-promo-banner__img"
      />
      <!-- Cover ICE logo with XYZ logo -->
      <div class="shop-promo-banner__logo">
        <span class="banner-logo-text">XYZ</span>
        <span class="banner-logo-tagline">WORLD</span>
      </div>
    </div>

    <!-- Filters + Grid -->
    <div class="collection-body container">
      <!-- Desktop Filter Sidebar -->
      <aside class="filter-sidebar hide-mobile">
        <div class="filter-group">
          <h3 class="filter-heading" @click="toggle('avail')">
            Availability <span>{{ openSections.avail ? '−' : '+' }}</span>
          </h3>
          <div v-if="openSections.avail" class="filter-options">
            <label class="filter-label">
              <input type="checkbox" v-model="filterInStock" /> In Stock
              <span class="filter-count">({{ inStockCount }})</span>
            </label>
            <label class="filter-label">
              <input type="checkbox" v-model="filterOutOfStock" /> Out of Stock
              <span class="filter-count">({{ outOfStockCount }})</span>
            </label>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-heading" @click="toggle('price')">
            Price <span>{{ openSections.price ? '−' : '+' }}</span>
          </h3>
          <div v-if="openSections.price" class="filter-options price-range">
            <div class="price-inputs">
              <div class="price-field">
                <span class="currency">৳</span>
                <input type="number" v-model.number="priceMin" placeholder="0" min="0" />
              </div>
              <span class="price-sep">—</span>
              <div class="price-field">
                <span class="currency">৳</span>
                <input type="number" v-model.number="priceMax" placeholder="Max" min="0" />
              </div>
            </div>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-heading" @click="toggle('tags')">
            More Filters <span>{{ openSections.tags ? '−' : '+' }}</span>
          </h3>
          <div v-if="openSections.tags" class="filter-options">
            <label v-for="tag in availableTags" :key="tag.value" class="filter-label">
              <input type="checkbox" :value="tag.value" v-model="selectedTags" />
              {{ tag.label }}
              <span class="filter-count">({{ tag.count }})</span>
            </label>
          </div>
        </div>

        <button v-if="hasActiveFilters" class="reset-btn" @click="resetFilters">
          Remove all filters
        </button>
      </aside>

      <!-- Main Content -->
      <div class="collection-main">
        <!-- Toolbar -->
        <div class="collection-toolbar">
          <!-- Mobile filter toggle -->
          <button class="mobile-filter-btn hide-desktop" @click="mobileFilterOpen = true">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M4.833 6.5a1.667 1.667 0 1 1 3.334 0 1.667 1.667 0 0 1-3.334 0M4.05 7H2.5a.5.5 0 0 1 0-1h1.55a2.5 2.5 0 0 1 4.9 0h8.55a.5.5 0 0 1 0 1H8.95a2.5 2.5 0 0 1-4.9 0m11.117 6.5a1.667 1.667 0 1 0-3.334 0 1.667 1.667 0 0 0 3.334 0M13.5 11a2.5 2.5 0 0 1 2.45 2h1.55a.5.5 0 0 1 0 1h-1.55a2.5 2.5 0 0 1-4.9 0H2.5a.5.5 0 0 1 0-1h8.55A2.5 2.5 0 0 1 13.5 11"/>
            </svg>
            Filter &amp; Sort
          </button>

          <div class="sort-bar">
            <label for="sort-select">Sort by:</label>
            <select id="sort-select" v-model="sortBy" class="sort-select">
              <option value="featured">Featured</option>
              <option value="best-selling">Best Selling</option>
              <option value="title-asc">Alphabetically, A–Z</option>
              <option value="title-desc">Alphabetically, Z–A</option>
              <option value="price-asc">Price, Low to High</option>
              <option value="price-desc">Price, High to Low</option>
            </select>
          </div>

          <div class="product-count">
            <span>{{ filteredProducts.length }} product{{ filteredProducts.length !== 1 ? 's' : '' }}</span>
          </div>
        </div>

        <!-- Active Filter Chips -->
        <div v-if="hasActiveFilters" class="active-filters">
          <span v-if="filterInStock" class="filter-chip">
            In Stock <button @click="filterInStock = false">✕</button>
          </span>
          <span v-if="filterOutOfStock" class="filter-chip">
            Out of Stock <button @click="filterOutOfStock = false">✕</button>
          </span>
          <span v-if="priceMin" class="filter-chip">
            From ৳{{ priceMin }} <button @click="priceMin = ''">✕</button>
          </span>
          <span v-if="priceMax" class="filter-chip">
            To ৳{{ priceMax }} <button @click="priceMax = ''">✕</button>
          </span>
          <span v-for="tag in selectedTags" :key="tag" class="filter-chip">
            {{ tag }} <button @click="removeTag(tag)">✕</button>
          </span>
          <button class="reset-all-link" @click="resetFilters">Remove all</button>
        </div>

        <!-- Product Grid -->
        <div class="product-grid" v-if="filteredProducts.length">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="product-card"
            @mouseenter="hoveredId = product.id"
            @mouseleave="hoveredId = null"
          >
            <a :href="product.slug" class="card-image-wrap">
              <img
                :src="hoveredId === product.id && product.hoverImg ? product.hoverImg : product.img"
                :alt="product.name"
                loading="lazy"
              />
              <span v-if="product.badge" class="card-badge" :class="product.soldOut ? 'sold-out' : 'on-sale'">
                {{ product.soldOut ? 'Sold Out' : product.badge }}
              </span>
            </a>

            <div class="card-info">
              <a :href="product.slug" class="card-name">{{ product.name }}</a>
              <div class="card-stars">
                <span v-for="n in 5" :key="n" :class="n <= Math.round(product.rating) ? 'star filled' : 'star'">★</span>
                <span class="review-count">({{ product.reviews }})</span>
              </div>
              <div class="card-pricing">
                <span class="price-sale">৳{{ product.price.toLocaleString() }}</span>
                <span v-if="product.originalPrice" class="price-original">৳{{ product.originalPrice.toLocaleString() }}</span>
                <span v-if="product.originalPrice" class="discount-pct">
                  {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% off
                </span>
              </div>
              <button
                v-if="!product.soldOut"
                class="add-to-cart-btn"
                @click="addToCart(product)"
              >Add to Cart</button>
              <button v-else class="add-to-cart-btn sold-out-btn" disabled>Sold Out</button>
            </div>
          </div>
        </div>

        <div v-else class="empty-collection">
          <p>No products match your filters.</p>
          <button class="btn-accent" @click="resetFilters">Clear filters</button>
        </div>
      </div>
    </div>

    <!-- Mobile Filter Drawer -->
    <transition name="slide-right">
      <div v-if="mobileFilterOpen" class="mobile-filter-overlay" @click.self="mobileFilterOpen = false">
        <div class="mobile-filter-drawer">
          <div class="drawer-header">
            <h2>Filter &amp; Sort</h2>
            <button @click="mobileFilterOpen = false">✕</button>
          </div>
          <div class="drawer-body">
            <div class="filter-group">
              <h3>Sort by</h3>
              <select v-model="sortBy" class="sort-select full-width">
                <option value="featured">Featured</option>
                <option value="best-selling">Best Selling</option>
                <option value="title-asc">Alphabetically, A–Z</option>
                <option value="title-desc">Alphabetically, Z–A</option>
                <option value="price-asc">Price, Low to High</option>
                <option value="price-desc">Price, High to Low</option>
              </select>
            </div>

            <div class="filter-group">
              <h3>Availability</h3>
              <label class="filter-label">
                <input type="checkbox" v-model="filterInStock" /> In Stock ({{ inStockCount }})
              </label>
              <label class="filter-label">
                <input type="checkbox" v-model="filterOutOfStock" /> Out of Stock ({{ outOfStockCount }})
              </label>
            </div>

            <div class="filter-group">
              <h3>Price</h3>
              <div class="price-inputs">
                <div class="price-field">
                  <span class="currency">৳</span>
                  <input type="number" v-model.number="priceMin" placeholder="0" />
                </div>
                <span class="price-sep">—</span>
                <div class="price-field">
                  <span class="currency">৳</span>
                  <input type="number" v-model.number="priceMax" placeholder="Max" />
                </div>
              </div>
            </div>

            <div class="filter-group">
              <h3>More Filters</h3>
              <label v-for="tag in availableTags" :key="tag.value" class="filter-label">
                <input type="checkbox" :value="tag.value" v-model="selectedTags" />
                {{ tag.label }} ({{ tag.count }})
              </label>
            </div>
          </div>
          <div class="drawer-footer">
            <button class="btn-outline" @click="resetFilters">Clear all</button>
            <button class="btn-accent" @click="mobileFilterOpen = false">
              Show {{ filteredProducts.length }} products
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { useCart } from '../composables/useCart.js'
import {
  primeProducts,
  audioProducts,
  powerProducts,
  cableProducts,
  newLaunches,
} from '../data/products.js'

const route = useRoute()
const { addToCart } = useCart()

const collectionSlug = computed(() => route.params.collection || 'all')

// Map collection slug to product list
const _allProducts = [
  ...primeProducts,
  ...audioProducts.filter(p => !primeProducts.find(pp => pp.id === p.id)),
  ...powerProducts.filter(p => !primeProducts.find(pp => pp.id === p.id)),
  ...cableProducts.filter(p => !primeProducts.find(pp => pp.id === p.id)),
  ...newLaunches.filter(p => !primeProducts.find(pp => pp.id === p.id)),
]
const allCollectionMap = {
  prime:  primeProducts,
  audio:  audioProducts,
  power:  powerProducts,
  cables: cableProducts,
  cable:  cableProducts,
  new:    newLaunches,
  all:    _allProducts,
  shop:   _allProducts,
}

const sourceProducts = computed(() => {
  return allCollectionMap[collectionSlug.value] || primeProducts
})

const collectionTitle = computed(() => {
  const map = {
    prime: 'New Prime Collection',
    audio: 'Audio',
    power: 'Power',
    cables: 'Cables',
    cable: 'Cables',
    new: 'New Arrivals',
    all: 'All Products',
    shop: 'Shop All',
  }
  return map[collectionSlug.value] || collectionSlug.value.charAt(0).toUpperCase() + collectionSlug.value.slice(1)
})

// Filter state
const filterInStock = ref(false)
const filterOutOfStock = ref(false)
const priceMin = ref('')
const priceMax = ref('')
const selectedTags = ref([])
const sortBy = ref('featured')
const mobileFilterOpen = ref(false)
const hoveredId = ref(null)

// Collapsible sections
const openSections = reactive({ avail: true, price: true, tags: true })
const toggle = (k) => { openSections[k] = !openSections[k] }

// Computed: tags from source products
const availableTags = computed(() => {
  const tagMap = {}
  sourceProducts.value.forEach(p => {
    (p.tags || []).forEach(t => {
      tagMap[t] = (tagMap[t] || 0) + 1
    })
  })
  return Object.entries(tagMap).map(([value, count]) => ({
    value,
    label: value.charAt(0).toUpperCase() + value.slice(1),
    count,
  }))
})

const inStockCount = computed(() => sourceProducts.value.filter(p => p.inStock !== false).length)
const outOfStockCount = computed(() => sourceProducts.value.filter(p => p.inStock === false || p.soldOut).length)

const hasActiveFilters = computed(() =>
  filterInStock.value || filterOutOfStock.value || priceMin.value || priceMax.value || selectedTags.value.length > 0
)

// Filtered + sorted products
const filteredProducts = computed(() => {
  let list = [...sourceProducts.value]

  if (filterInStock.value && !filterOutOfStock.value) {
    list = list.filter(p => p.inStock !== false && !p.soldOut)
  }
  if (filterOutOfStock.value && !filterInStock.value) {
    list = list.filter(p => p.inStock === false || p.soldOut)
  }

  if (priceMin.value !== '' && priceMin.value !== null) {
    list = list.filter(p => p.price >= priceMin.value)
  }
  if (priceMax.value !== '' && priceMax.value !== null) {
    list = list.filter(p => p.price <= priceMax.value)
  }

  if (selectedTags.value.length) {
    list = list.filter(p => selectedTags.value.every(t => (p.tags || []).includes(t)))
  }

  switch (sortBy.value) {
    case 'title-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break
    case 'title-desc': list.sort((a, b) => b.name.localeCompare(a.name)); break
    case 'price-asc': list.sort((a, b) => a.price - b.price); break
    case 'price-desc': list.sort((a, b) => b.price - a.price); break
    case 'best-selling': list.sort((a, b) => (b.reviews || 0) - (a.reviews || 0)); break
  }

  return list
})

function resetFilters() {
  filterInStock.value = false
  filterOutOfStock.value = false
  priceMin.value = ''
  priceMax.value = ''
  selectedTags.value = []
}

function removeTag(tag) {
  selectedTags.value = selectedTags.value.filter(t => t !== tag)
}
</script>

<style scoped>
.collection-page {
  min-height: 60vh;
  padding-bottom: 60px;
}

/* Breadcrumb */
.breadcrumb {
  font-size: 13px;
  padding: 10px 0 6px;
  color: #666;
  display: flex;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
}
.breadcrumb a { color: inherit; text-decoration: none; }
.breadcrumb a:hover { text-decoration: underline; }
.breadcrumb span:last-child { color: #111; font-weight: 500; }

/* Collection Banner */
.collection-banner {
  padding: 18px 0 10px;
}
.collection-title {
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 700;
  color: #111;
  margin: 0;
}

/* Shop Promo Banner */
.shop-promo-banner {
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  width: 100vw;
  overflow: hidden;
  margin-bottom: 8px;
}
.shop-promo-banner__img {
  width: 100%;
  display: block;
  height: auto;
}
.shop-promo-banner__logo {
  position: absolute;
  top: 3%;
  left: 1.5%;
  display: flex;
  align-items: baseline;
  gap: 3px;
  background: #f8b4c0;
  padding: 1% 2%;
  border-radius: 6px;
  min-width: 12%;
}
.banner-logo-text {
  font-size: clamp(1rem, 3.2vw, 2.6rem);
  font-weight: 900;
  color: var(--accent);
  letter-spacing: -1px;
  line-height: 1;
}
.banner-logo-tagline {
  font-size: clamp(0.4rem, 1.1vw, 0.85rem);
  font-weight: 700;
  color: #555;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* Body layout */
.collection-body {
  display: flex;
  gap: 32px;
  align-items: flex-start;
  margin-top: 20px;
}

/* Sidebar */
.filter-sidebar {
  width: 220px;
  flex-shrink: 0;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px;
  background: #fff;
  position: sticky;
  top: 80px;
}
.filter-group {
  margin-bottom: 18px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 14px;
}
.filter-group:last-child { border-bottom: none; margin-bottom: 0; }
.filter-heading {
  font-size: 14px;
  font-weight: 600;
  color: #111;
  margin: 0 0 10px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  user-select: none;
}
.filter-options { display: flex; flex-direction: column; gap: 8px; }
.filter-label {
  font-size: 13px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.filter-label input[type="checkbox"] { accent-color: var(--accent); width: 14px; height: 14px; }
.filter-count { color: #888; font-size: 12px; margin-left: auto; }
.price-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.price-field {
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 4px 8px;
  gap: 4px;
  flex: 1;
}
.currency { font-size: 12px; color: #666; }
.price-field input {
  border: none;
  outline: none;
  font-size: 13px;
  width: 100%;
  background: transparent;
}
.price-sep { color: #888; font-size: 12px; }
.reset-btn {
  font-size: 13px;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  margin-top: 4px;
}

/* Main content */
.collection-main { flex: 1; min-width: 0; }

/* Toolbar */
.collection-toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 14px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 12px;
}
.sort-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.sort-select {
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 13px;
  outline: none;
  background: #fff;
  cursor: pointer;
}
.sort-select.full-width { width: 100%; }
.product-count {
  margin-left: auto;
  font-size: 13px;
  color: #555;
}
.mobile-filter-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 6px 12px;
  background: #fff;
  cursor: pointer;
}

/* Active filter chips */
.active-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
  align-items: center;
}
.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #f4f4f4;
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 12px;
}
.filter-chip button {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 11px;
  color: #555;
  padding: 0;
  line-height: 1;
}
.reset-all-link {
  font-size: 12px;
  color: var(--accent);
  background: none;
  border: none;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
}

/* Product Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
@media (max-width: 1200px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 768px) {
  .collection-body { flex-direction: column; }
  .filter-sidebar { display: none; }
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .product-count { margin-left: 0; }
  .collection-toolbar { gap: 8px; }
}

/* Product Card */
.product-card {
  border: 1px solid #efefef;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
  transition: box-shadow .2s;
}
.product-card:hover { box-shadow: 0 6px 24px rgba(0,0,0,.10); }
.card-image-wrap {
  display: block;
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f8f8f8;
}
.card-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform .3s;
  padding: 8px;
}
.product-card:hover .card-image-wrap img { transform: scale(1.04); }
.card-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
  letter-spacing: .5px;
  text-transform: uppercase;
}
.card-badge.on-sale { background: var(--accent); color: #fff; }
.card-badge.sold-out { background: #777; color: #fff; }

.card-info {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.card-name {
  font-size: 13px;
  font-weight: 600;
  color: #111;
  text-decoration: none;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-stars { display: flex; align-items: center; gap: 2px; }
.star { color: #ddd; font-size: 13px; }
.star.filled { color: #f59e0b; }
.review-count { font-size: 11px; color: #888; margin-left: 4px; }
.card-pricing { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; }
.price-sale { font-size: 15px; font-weight: 700; color: #111; }
.price-original { font-size: 12px; color: #999; text-decoration: line-through; }
.discount-pct { font-size: 12px; color: var(--accent); font-weight: 600; }
.add-to-cart-btn {
  width: 100%;
  background: #111;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 9px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s;
  margin-top: 4px;
}
.add-to-cart-btn:hover { background: var(--accent); }
.add-to-cart-btn.sold-out-btn { background: #ccc; cursor: not-allowed; }

.empty-collection {
  text-align: center;
  padding: 40px 0;
  color: #666;
}

/* Mobile Filter Drawer */
.mobile-filter-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.5);
  z-index: 300;
  display: flex;
  justify-content: flex-end;
}
.mobile-filter-drawer {
  width: min(340px, 90vw);
  background: #fff;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #eee;
}
.drawer-header h2 { font-size: 16px; margin: 0; }
.drawer-header button { background: none; border: none; font-size: 20px; cursor: pointer; }
.drawer-body { flex: 1; padding: 16px; overflow-y: auto; }
.drawer-body .filter-group { margin-bottom: 20px; }
.drawer-body .filter-group h3 { font-size: 14px; font-weight: 600; margin: 0 0 10px; }
.drawer-footer {
  display: flex;
  gap: 10px;
  padding: 16px;
  border-top: 1px solid #eee;
}
.drawer-footer .btn-outline, .drawer-footer .btn-accent {
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
}
.drawer-footer .btn-outline { background: #f4f4f4; color: #333; border: 1px solid #ddd; }
.drawer-footer .btn-accent { background: var(--accent); color: #fff; }

/* Transitions */
.slide-right-enter-active, .slide-right-leave-active { transition: opacity .25s; }
.slide-right-enter-from, .slide-right-leave-to { opacity: 0; }
.slide-right-enter-active .mobile-filter-drawer,
.slide-right-leave-active .mobile-filter-drawer { transition: transform .25s ease; }
.slide-right-enter-from .mobile-filter-drawer,
.slide-right-leave-to .mobile-filter-drawer { transform: translateX(100%); }

/* hide utilities */
.hide-mobile { display: block; }
.hide-desktop { display: none; }
@media (max-width: 768px) {
  .hide-mobile { display: none; }
  .hide-desktop { display: flex; }
}
</style>

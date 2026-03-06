<template>
  <main>
    <HeroSlider />
    <PartnersMarquee />
    <ShopByCategory />

    <ProductSection
      title="XYZ Audio"
      :products="audioProducts"
      view-all-href="#/collections/audio"
    />

    <ShopByVibe />

    <ProductSection
      title="New Launches"
      :products="newLaunches"
      view-all-href="#/collections/new"
    />

    <ProductSection
      title="Power Up"
      :products="powerProducts"
      view-all-href="#/collections/power"
    />

    <GetXYZed />

    <ProductSection
      title="Cables &amp; Accessories"
      :products="cableProducts"
      view-all-href="#/collections/cables"
    />

    <BlogSection />
  </main>
</template>

<script setup>
import HeroSlider      from '../components/HeroSlider.vue'
import PartnersMarquee from '../components/PartnersMarquee.vue'
import ShopByCategory  from '../components/ShopByCategory.vue'
import ProductSection  from '../components/ProductSection.vue'
import ShopByVibe      from '../components/ShopByVibe.vue'
import GetXYZed        from '../components/GetXYZed.vue'
import BlogSection     from '../components/BlogSection.vue'

import {
  audioProducts,
  newLaunches,
  powerProducts,
  cableProducts,
} from '../data/products.js'
</script>

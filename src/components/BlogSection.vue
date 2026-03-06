<template>
  <section class="blog-section section-gap">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Latest from XYZ World</h2>
        <a href="/blogs" class="btn-outline view-all">See All Posts</a>
      </div>

      <div class="blog-grid">
        <a
          v-for="post in blogPosts"
          :key="post.slug"
          :href="`/blogs/news/${post.slug}`"
          class="blog-card"
        >
          <div class="blog-img-wrap">
            <img :src="post.img" :alt="post.title" loading="lazy" />
            <span class="blog-tag">{{ post.tag }}</span>
          </div>
          <div class="blog-body">
            <p class="blog-date">{{ post.date }}</p>
            <h3 class="blog-title">{{ post.title }}</h3>
            <p class="blog-excerpt">{{ post.excerpt }}</p>
            <span class="blog-read-more">Read More →</span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { blogPosts } from '../data/products.js'
</script>

<style scoped>
.blog-section { background: var(--bg); }

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}
.section-header .section-title { margin-bottom: 0; }
.view-all { padding: 8px 20px; font-size: .85rem; }

.blog-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.blog-card {
  background: var(--surface);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
  transition: transform var(--transition), box-shadow var(--transition);
  display: flex;
  flex-direction: column;
}
.blog-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.blog-img-wrap {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
}
.blog-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .45s ease;
}
.blog-card:hover .blog-img-wrap img { transform: scale(1.05); }

.blog-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--accent);
  color: #fff;
  font-size: .72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .5px;
  padding: 3px 10px;
  border-radius: 50px;
}

.blog-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.blog-date {
  font-size: .78rem;
  color: var(--text-muted);
}
.blog-title {
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
}
.blog-excerpt {
  font-size: .9rem;
  color: var(--text-muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.blog-read-more {
  font-size: .88rem;
  font-weight: 600;
  color: var(--accent);
  margin-top: auto;
}

@media (max-width: 768px) {
  .blog-grid { grid-template-columns: 1fr; }
}
</style>

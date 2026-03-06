<template>
  <footer class="footer">
    <div class="footer-top">
      <div class="container footer-grid">
        <!-- Brand -->
        <div class="footer-brand">
          <div class="footer-logo">
            <span class="logo-text">XYZ</span>
            <span class="logo-tagline">WORLD</span>
          </div>
          <p class="brand-tagline">Premium audio, power & cable accessories. #GETXYZED</p>
          <div class="social-links">
            <a href="https://facebook.com" target="_blank" aria-label="Facebook" class="social-btn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" aria-label="Instagram" class="social-btn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" stroke-width="2"/>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" aria-label="YouTube" class="social-btn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Company Links -->
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li v-for="link in footerLinks.company" :key="link.label">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </div>

        <!-- Shopping Links -->
        <div class="footer-col">
          <h4>Shopping</h4>
          <ul>
            <li v-for="link in footerLinks.shopping" :key="link.label">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="footer-col">
          <h4>Stay Updated</h4>
          <p class="newsletter-sub">Get the latest drops, deals, and tech tips.</p>
          <form class="newsletter-form" @submit.prevent="subscribe">
            <input
              v-model="email"
              type="email"
              placeholder="your@email.com"
              required
            />
            <button type="submit" class="btn-accent">Subscribe</button>
          </form>
          <p v-if="subscribed" class="subscribe-thanks">🎉 You're subscribed!</p>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>© {{ new Date().getFullYear() }} XYZ World. All rights reserved.</p>
        <div class="payment-icons">
          <span>bKash</span>
          <span>Nagad</span>
          <span>Visa</span>
          <span>Mastercard</span>
          <span>COD</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { footerLinks } from '../data/products.js'

const email = ref('')
const subscribed = ref(false)

function subscribe() {
  if (email.value) {
    subscribed.value = true
    email.value = ''
  }
}
</script>

<style scoped>
.footer { background: #0f172a; color: #94a3b8; font-size: .9rem; }

.footer-top { padding: 64px 0 40px; }

.footer-grid {
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr 1.5fr;
  gap: 40px;
}

/* Brand */
.footer-brand { display: flex; flex-direction: column; gap: 14px; }
.footer-logo { display: flex; align-items: baseline; gap: 4px; }
.logo-text { font-size: 1.8rem; font-weight: 900; color: var(--accent); letter-spacing: -1px; }
.logo-tagline { font-size: .7rem; font-weight: 700; color: #64748b; letter-spacing: 2px; text-transform: uppercase; }
.brand-tagline { font-size: .88rem; line-height: 1.6; max-width: 260px; }

.social-links { display: flex; gap: 10px; }
.social-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #1e293b;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  transition: background var(--transition), color var(--transition);
}
.social-btn:hover { background: var(--accent); color: #fff; }

/* Cols */
.footer-col { display: flex; flex-direction: column; gap: 12px; }
.footer-col h4 { font-size: .9rem; font-weight: 700; color: #f1f5f9; letter-spacing: .5px; text-transform: uppercase; }
.footer-col ul { display: flex; flex-direction: column; gap: 8px; }
.footer-col a { color: #94a3b8; transition: color var(--transition); }
.footer-col a:hover { color: var(--accent); }

/* Newsletter */
.newsletter-sub { font-size: .85rem; line-height: 1.5; }
.newsletter-form { display: flex; flex-direction: column; gap: 8px; }
.newsletter-form input {
  background: #1e293b;
  border: 1.5px solid #334155;
  border-radius: 8px;
  padding: 10px 14px;
  color: #f1f5f9;
  font-size: .88rem;
  outline: none;
  transition: border-color var(--transition);
}
.newsletter-form input::placeholder { color: #64748b; }
.newsletter-form input:focus { border-color: var(--accent); }
.newsletter-form .btn-accent { width: 100%; padding: 10px; border-radius: 8px; }
.subscribe-thanks { color: var(--accent); font-size: .85rem; }

/* Bottom */
.footer-bottom {
  border-top: 1px solid #1e293b;
  padding: 18px 0;
}
.footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  font-size: .82rem;
}
.payment-icons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.payment-icons span {
  background: #1e293b;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: .75rem;
  font-weight: 600;
  color: #94a3b8;
}

@media (max-width: 1024px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
}
@media (max-width: 640px) {
  .footer-grid { grid-template-columns: 1fr; }
  .footer-bottom-inner { justify-content: center; text-align: center; }
}
</style>

<template>
  <div class="ct-page">
    <!-- Hero -->
    <div class="ct-hero">
      <div class="ct-hero__content">
        <span class="ct-hero__tag">Get In Touch</span>
        <h1 class="ct-hero__title">Contact Us</h1>
        <p class="ct-hero__sub">Have a question or feedback? We'd love to hear from you. Our team responds within 24 hours.</p>
      </div>
    </div>

    <div class="container ct-body">
      <div class="ct-layout">

        <!-- Left: Contact Info -->
        <div class="ct-info">
          <h2>Our Contact Info</h2>
          <p class="ct-info__desc">Reach us through any of the channels below or fill out the form and we'll get back to you shortly.</p>

          <div class="ct-info-list">
            <div class="ct-info-item">
              <div class="ct-info-icon">📍</div>
              <div>
                <strong>Address</strong>
                <p>Dhaka<br> Bangladesh</p>
              </div>
            </div>
            <div class="ct-info-item">
              <div class="ct-info-icon">📞</div>
              <div>
                <strong>Phone</strong>
                <p>+880 123456789</p>
                <span class="ct-hours">Sat – Thu: 10am – 8pm</span>
              </div>
            </div>
            <div class="ct-info-item">
              <div class="ct-info-icon">📧</div>
              <div>
                <strong>Email</strong>
                <p>info@xyzworld.tech</p>
                <span class="ct-hours">Response within 24h</span>
              </div>
            </div>
            <div class="ct-info-item">
              <div class="ct-info-icon">💬</div>
              <div>
                <strong>WhatsApp</strong>
                <a href="https://wa.me/880123456789" target="_blank" class="ct-wa-link">+880 1792-402234</a>
                <span class="ct-hours">Quick response</span>
              </div>
            </div>
          </div>

          <!-- Social -->
          <div class="ct-social">
            <h4>Follow Us</h4>
            <div class="ct-social-links">
              <a href="#" target="_blank" class="ct-social-btn ct-fb">Facebook</a>
              <a href="#" target="_blank" class="ct-social-btn ct-ig">Instagram</a>
              <a href="#" target="_blank" class="ct-social-btn ct-yt">YouTube</a>
              <a href="#" target="_blank" class="ct-social-btn ct-tt">TikTok</a>
            </div>
          </div>
        </div>

        <!-- Right: Form -->
        <div class="ct-form-card">
          <h2>Send Us a Message</h2>
          <p class="ct-form-sub">Fill in the details below and we'll respond as soon as possible.</p>

          <form class="ct-form" @submit.prevent="submitForm">
            <div class="ct-form-row">
              <div class="ct-field">
                <label for="ct-name">Full Name <span class="ct-req">*</span></label>
                <input id="ct-name" v-model="form.name" type="text" placeholder="Your full name" required />
              </div>
              <div class="ct-field">
                <label for="ct-email">Email Address <span class="ct-req">*</span></label>
                <input id="ct-email" v-model="form.email" type="email" placeholder="you@example.com" required />
              </div>
            </div>

            <div class="ct-form-row">
              <div class="ct-field">
                <label for="ct-phone">Phone Number</label>
                <input id="ct-phone" v-model="form.phone" type="tel" placeholder="01XXXXXXXXX" />
              </div>
              <div class="ct-field">
                <label for="ct-subject">Subject <span class="ct-req">*</span></label>
                <select id="ct-subject" v-model="form.subject" required>
                  <option value="" disabled>-- Select a topic --</option>
                  <option>Product Inquiry</option>
                  <option>Order Status</option>
                  <option>Warranty &amp; Service</option>
                  <option>Return &amp; Refund</option>
                  <option>Dealer / Corporate</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div class="ct-field">
              <label for="ct-message">Message <span class="ct-req">*</span></label>
              <textarea id="ct-message" v-model="form.message" rows="6" placeholder="Write your message here..." required></textarea>
            </div>

            <div v-if="submitted" class="ct-success">
              ✅ Thank you! Your message has been sent. We'll get back to you within 24 hours.
            </div>

            <button type="submit" class="ct-submit" :disabled="submitted">
              {{ submitted ? 'Message Sent' : 'Send Message' }}
            </button>
          </form>
        </div>

      </div>

      <!-- Map -->
      <div class="ct-map">
        <div class="ct-map__label">
          <span>📍</span>
          <span>Dhaka - Bangladesh</span>
          <a href="#" target="_blank" class="ct-map__directions">Get Directions ↗</a>
        </div>
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=91.8229%2C22.3609%2C91.8429%2C22.3809&amp;layer=mapnik&amp;marker=22.3709%2C91.8329"
          width="100%"
          height="380"
          style="border:0;"
          allowfullscreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const submitted = ref(false)

function submitForm() {
  console.log('Contact form:', { ...form })
  submitted.value = true
}
</script>

<style scoped>
/* ── Hero ─────────────────────────────────────────── */
.ct-hero {
  background: linear-gradient(135deg, #0D9488 0%, #0a7a70 60%, #064e46 100%);
  padding: 72px 24px 60px;
  text-align: center;
}
.ct-hero__content { position: relative; z-index: 1; }
.ct-hero__tag {
  display: inline-block;
  background: rgba(255,255,255,.15);
  color: #fff;
  font-size: .75rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 4px 14px;
  border-radius: 20px;
  margin-bottom: 16px;
}
.ct-hero__title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  color: #fff;
  margin: 0 0 12px;
}
.ct-hero__sub {
  color: rgba(255,255,255,.82);
  font-size: 1rem;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ── Body ─────────────────────────────────────────── */
.ct-body {
  padding-top: 52px;
  padding-bottom: 64px;
}

/* ── Two-column layout ────────────────────────────── */
.ct-layout {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 32px;
  margin-bottom: 48px;
  align-items: start;
}

/* ── Info column ──────────────────────────────────── */
.ct-info h2 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 8px;
}
.ct-info__desc {
  font-size: .87rem;
  color: #666;
  line-height: 1.6;
  margin: 0 0 24px;
}
.ct-info-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 28px;
}
.ct-info-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: #fff;
  border: 1px solid #e8e8e4;
  border-radius: 10px;
  padding: 16px 18px;
}
.ct-info-icon { font-size: 1.4rem; flex-shrink: 0; margin-top: 1px; }
.ct-info-item strong {
  display: block;
  font-size: .85rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 3px;
}
.ct-info-item p, .ct-info-item a {
  font-size: .82rem;
  color: #555;
  margin: 0;
  line-height: 1.5;
  display: block;
}
.ct-wa-link { color: #0D9488; text-decoration: none; font-weight: 600; }
.ct-wa-link:hover { text-decoration: underline; }
.ct-hours { font-size: .76rem; color: #0D9488; display: block; margin-top: 2px; }

/* ── Social ───────────────────────────────────────── */
.ct-social h4 { font-size: .88rem; font-weight: 700; color: #111; margin: 0 0 10px; }
.ct-social-links { display: flex; flex-wrap: wrap; gap: 8px; }
.ct-social-btn {
  padding: 7px 16px;
  border-radius: 20px;
  font-size: .78rem;
  font-weight: 700;
  text-decoration: none;
  color: #fff;
}
.ct-fb { background: #1877f2; }
.ct-ig { background: linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888); }
.ct-yt { background: #ff0000; }
.ct-tt { background: #010101; }

/* ── Form card ────────────────────────────────────── */
.ct-form-card {
  background: #fff;
  border: 1px solid #e8e8e4;
  border-radius: 16px;
  padding: 36px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
}
.ct-form-card h2 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 6px;
}
.ct-form-sub {
  font-size: .86rem;
  color: #777;
  margin: 0 0 24px;
  line-height: 1.5;
}
.ct-form { display: flex; flex-direction: column; gap: 18px; }
.ct-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.ct-field { display: flex; flex-direction: column; gap: 6px; }
.ct-field label { font-size: .84rem; font-weight: 600; color: #333; }
.ct-req { color: #e53e3e; }
.ct-field input,
.ct-field select,
.ct-field textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1.5px solid #d9d9d4;
  border-radius: 8px;
  font-size: .9rem;
  color: #111;
  background: #fafaf8;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
  transition: border-color .2s, box-shadow .2s;
}
.ct-field input:focus,
.ct-field select:focus,
.ct-field textarea:focus {
  border-color: #0D9488;
  box-shadow: 0 0 0 3px rgba(13,148,136,.12);
  background: #fff;
}
.ct-field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23555' d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}
.ct-field textarea { resize: vertical; min-height: 140px; }
.ct-success {
  background: #ecfdf5;
  border: 1px solid #6ee7b7;
  color: #065f46;
  border-radius: 8px;
  padding: 14px 18px;
  font-size: .9rem;
  font-weight: 600;
}
.ct-submit {
  background: #0D9488;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: .97rem;
  font-weight: 700;
  cursor: pointer;
  align-self: flex-start;
  transition: background .2s, transform .15s;
}
.ct-submit:hover:not(:disabled) { background: #0a7a70; transform: translateY(-1px); }
.ct-submit:disabled { background: #a0c4c1; cursor: default; }

/* ── Map ──────────────────────────────────────────── */
.ct-map {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e8e8e4;
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
}
.ct-map__label {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  padding: 12px 18px;
  font-size: .85rem;
  color: #333;
  border-bottom: 1px solid #e8e8e4;
  font-weight: 500;
}
.ct-map__directions {
  margin-left: auto;
  color: #0D9488;
  font-weight: 700;
  text-decoration: none;
  font-size: .82rem;
}
.ct-map__directions:hover { text-decoration: underline; }

/* ── Responsive ───────────────────────────────────── */
@media (max-width: 900px) {
  .ct-layout { grid-template-columns: 1fr; }
  .ct-form-card { padding: 28px 24px; }
}
@media (max-width: 560px) {
  .ct-hero { padding: 48px 20px 40px; }
  .ct-form-row { grid-template-columns: 1fr; }
  .ct-submit { width: 100%; text-align: center; }
}
</style>

<template>
  <div class="sc-page">
    <!-- Hero Banner -->
    <div class="sc-hero">
      <div class="sc-hero__overlay"></div>
      <div class="sc-hero__content">
        <span class="sc-hero__tag">Support &amp; Repair</span>
        <h1 class="sc-hero__title">Service Center</h1>
        <p class="sc-hero__sub">Submit your repair request and our team will get back to you within 24 hours.</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container sc-body">
      <!-- Info Cards Row -->
      <div class="sc-info-row">
        <div class="sc-info-card">
          <div class="sc-info-icon">📍</div>
          <div>
            <strong>Location</strong>
            <p>Dhaka<br> Bangladesh</p>
          </div>
        </div>
        <div class="sc-info-card">
          <div class="sc-info-icon">📞</div>
          <div>
            <strong>Hotline</strong>
            <p>+880 123456789<br><span class="sc-hours">Sat – Thu: 10am – 8pm</span></p>
          </div>
        </div>
        <div class="sc-info-card">
          <div class="sc-info-icon">📧</div>
          <div>
            <strong>Email</strong>
            <p>info@xyz.tech<br><span class="sc-hours">Response within 24h</span></p>
          </div>
        </div>
        <div class="sc-info-card">
          <div class="sc-info-icon">💬</div>
          <div>
            <strong>WhatsApp</strong>
            <p><a href="https://wa.me/8801792402234" target="_blank" class="sc-wa-link">+880 1792-402234</a><br><span class="sc-hours">Quick response</span></p>
          </div>
        </div>
      </div>

      <!-- Form Section -->
      <div class="sc-form-section">
        <div class="sc-form-header">
          <h2>Submit a Repair Request</h2>
          <p class="sc-intro">At <strong>XYZ</strong>, all products undergo a thorough quality assurance and control process to guarantee their quality and size. In the rare event that our product(s) do not meet expectations, customers can take advantage of our servicing team.</p>
          <p class="sc-intro"><strong>Proof of Purchase:</strong> The <strong>mobile number</strong> is necessary for any servicing claim to be valid.</p>
          <p class="sc-intro"><strong>Please fill out the form.</strong> We will take care of the rest and respond within <strong>3 working days</strong>.</p>
        </div>
        <!-- Custom Repair Request Form -->
        <form class="sc-custom-form" @submit.prevent="submitForm">
          <div class="sc-form-row">
            <div class="sc-field">
              <label for="sc-name">Full Name <span class="sc-req">*</span></label>
              <input id="sc-name" v-model="form.name" type="text" placeholder="Enter your full name" required />
            </div>
            <div class="sc-field">
              <label for="sc-mobile">Mobile Number <span class="sc-req">*</span></label>
              <input id="sc-mobile" v-model="form.mobile" type="tel" placeholder="e.g. 01XXXXXXXXX" required />
            </div>
          </div>

          <div class="sc-field">
            <label for="sc-address">Full Address <span class="sc-req">*</span></label>
            <input id="sc-address" v-model="form.address" type="text" placeholder="House, Road, Area, District" required />
          </div>

          <div class="sc-form-row">
            <div class="sc-field">
              <label for="sc-product">Select Product <span class="sc-req">*</span></label>
              <select id="sc-product" v-model="form.product" required>
                <option value="" disabled>-- Choose your product --</option>
                <optgroup label="Audio">
                  <option>XYZ PRIME PRO Glacier Gray</option>
                  <option>XYZ PRIME PRO Forrest Green</option>
                  <option>XYZ PRIME PRO Lavender</option>
                  <option>XYZ PRIME PRO Black</option>
                  <option>XYZ PRIME Navy Blue</option>
                  <option>XYZ PRIME Brown Mocha</option>
                  <option>XYZ AURA</option>
                </optgroup>
                <optgroup label="Power">
                  <option>XYZ Power Bank</option>
                  <option>XYZ Power Charger 20W</option>
                  <option>XYZ Car Charger 48W</option>
                </optgroup>
                <optgroup label="Cable">
                  <option>XYZ Type C to Type C</option>
                  <option>XYZ Type C to Lightning</option>
                  <option>XYZ Type A to Type C</option>
                  <option>XYZ Type A to Micro USB</option>
                  <option>XYZ Type A to Lightning</option>
                </optgroup>
                <optgroup label="Other">
                  <option>Other / Not listed</option>
                </optgroup>
              </select>
            </div>
            <div class="sc-field">
              <label for="sc-purchase">Purchase Date</label>
              <input id="sc-purchase" v-model="form.purchaseDate" type="date" />
            </div>
          </div>

          <div class="sc-field">
            <label for="sc-problem">Describe the Problem <span class="sc-req">*</span></label>
            <textarea id="sc-problem" v-model="form.problem" rows="5" placeholder="Please describe what issue you are experiencing with your product..." required></textarea>
          </div>

          <div class="sc-field sc-field--check">
            <input id="sc-terms" v-model="form.agreed" type="checkbox" required />
            <label for="sc-terms">I confirm that the mobile number provided is my purchase proof and I agree to the <a href="#" class="sc-link">warranty policy</a>.</label>
          </div>

          <div v-if="submitted" class="sc-success">
            ✅ Your request has been submitted! Our team will contact you within 3 working days.
          </div>

          <button type="submit" class="sc-submit" :disabled="submitted">
            {{ submitted ? 'Request Submitted' : 'Submit Repair Request' }}
          </button>
        </form>
      </div>

      <!-- FAQ Section -->
      <div class="sc-faq">
        <h2>Frequently Asked Questions</h2>
        <div class="sc-faq-grid">
          <div class="sc-faq-item">
            <h4>What products do you service?</h4>
            <p>We service all XYZ World branded products including earbuds, headphones, power banks, cables, and accessories.</p>
          </div>
          <div class="sc-faq-item">
            <h4>How long does a repair take?</h4>
            <p>Standard repairs typically take 3–7 business days. Urgent repairs may be available upon request.</p>
          </div>
          <div class="sc-faq-item">
            <h4>Is my product under warranty?</h4>
            <p>XYZ World products come with an official manufacturer's warranty. Bring your purchase receipt for verification.</p>
          </div>
          <div class="sc-faq-item">
            <h4>Do I need an appointment?</h4>
            <p>Walk-ins are welcome, but scheduling via the form above ensures a dedicated technician is available for you.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  name: '',
  mobile: '',
  address: '',
  product: '',
  purchaseDate: '',
  problem: '',
  agreed: false,
})

const submitted = ref(false)

function submitForm() {
  // In a real app you'd POST to an API here
  console.log('Service request:', { ...form })
  submitted.value = true
}
</script>

<style scoped>
/* ── Hero ─────────────────────────────────────────── */
.sc-hero {
  position: relative;
  background: linear-gradient(135deg, #0D9488 0%, #0a6b63 60%, #064e46 100%);
  padding: 72px 24px 60px;
  text-align: center;
  overflow: hidden;
}
.sc-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://iceworld.tech/cdn/shop/files/ICE_LOGO.png?v=1747849649&width=600') center/300px no-repeat;
  opacity: 0.04;
}
.sc-hero__overlay { display: none; }
.sc-hero__content { position: relative; z-index: 1; }
.sc-hero__tag {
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
.sc-hero__title {
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  color: #fff;
  margin: 0 0 12px;
  line-height: 1.15;
}
.sc-hero__sub {
  color: rgba(255,255,255,.8);
  font-size: 1rem;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ── Body ─────────────────────────────────────────── */
.sc-body {
  padding-top: 48px;
  padding-bottom: 64px;
}

/* ── Info Cards ───────────────────────────────────── */
.sc-info-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 48px;
}
.sc-info-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: #fff;
  border: 1px solid #e8e8e4;
  border-radius: 12px;
  padding: 20px 18px;
  box-shadow: 0 2px 8px rgba(0,0,0,.04);
  transition: transform .2s, box-shadow .2s;
}
.sc-info-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(13,148,136,.12);
}
.sc-info-icon {
  font-size: 1.6rem;
  flex-shrink: 0;
  margin-top: 2px;
}
.sc-info-card strong {
  display: block;
  font-size: .88rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 4px;
}
.sc-info-card p {
  font-size: .82rem;
  color: #555;
  margin: 0;
  line-height: 1.5;
}
.sc-hours { color: #0D9488; font-size: .78rem; }
.sc-wa-link { color: #0D9488; text-decoration: none; font-weight: 600; }
.sc-wa-link:hover { text-decoration: underline; }

/* ── Form Section ─────────────────────────────────── */
.sc-form-section {
  background: #fff;
  border: 1px solid #e8e8e4;
  border-radius: 16px;
  padding: 36px 40px;
  margin-bottom: 48px;
  box-shadow: 0 2px 12px rgba(0,0,0,.05);
}
.sc-form-header {
  text-align: center;
  margin-bottom: 28px;
}
.sc-form-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 12px;
}
.sc-intro {
  color: #444;
  font-size: .92rem;
  max-width: 680px;
  margin: 0 auto 10px;
  line-height: 1.7;
  text-align: left;
}
/* ── Custom Form ──────────────────────────────────── */
.sc-custom-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.sc-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.sc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sc-field label {
  font-size: .84rem;
  font-weight: 600;
  color: #333;
}
.sc-req { color: #e53e3e; }
.sc-field input,
.sc-field select,
.sc-field textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1.5px solid #d9d9d4;
  border-radius: 8px;
  font-size: .9rem;
  color: #111;
  background: #fafaf8;
  transition: border-color .2s, box-shadow .2s;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;
}
.sc-field input:focus,
.sc-field select:focus,
.sc-field textarea:focus {
  border-color: #0D9488;
  box-shadow: 0 0 0 3px rgba(13,148,136,.12);
  background: #fff;
}
.sc-field select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23555' d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}
.sc-field textarea { resize: vertical; min-height: 120px; }
.sc-field--check {
  flex-direction: row;
  align-items: flex-start;
  gap: 10px;
}
.sc-field--check input[type="checkbox"] {
  width: 16px;
  height: 16px;
  margin-top: 2px;
  flex-shrink: 0;
  accent-color: #0D9488;
}
.sc-field--check label {
  font-size: .83rem;
  font-weight: 400;
  color: #555;
  line-height: 1.5;
}
.sc-link { color: #0D9488; }
.sc-success {
  background: #ecfdf5;
  border: 1px solid #6ee7b7;
  color: #065f46;
  border-radius: 8px;
  padding: 14px 18px;
  font-size: .9rem;
  font-weight: 600;
}
.sc-submit {
  background: #0D9488;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: .97rem;
  font-weight: 700;
  cursor: pointer;
  transition: background .2s, transform .15s;
  align-self: flex-start;
}
.sc-submit:hover:not(:disabled) {
  background: #0a7a70;
  transform: translateY(-1px);
}
.sc-submit:disabled {
  background: #a0c4c1;
  cursor: default;
}

/* ── FAQ ──────────────────────────────────────────── */
.sc-faq h2 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 24px;
  text-align: center;
}
.sc-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.sc-faq-item {
  background: #fff;
  border: 1px solid #e8e8e4;
  border-left: 4px solid #0D9488;
  border-radius: 10px;
  padding: 20px 22px;
}
.sc-faq-item h4 {
  font-size: .92rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 8px;
}
.sc-faq-item p {
  font-size: .83rem;
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* ── Responsive ───────────────────────────────────── */
@media (max-width: 960px) {
  .sc-info-row { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .sc-hero { padding: 48px 20px 40px; }
  .sc-info-row { grid-template-columns: 1fr; }
  .sc-faq-grid { grid-template-columns: 1fr; }
  .sc-form-section { padding: 24px 18px; }
  .sc-form-row { grid-template-columns: 1fr; }
  .sc-submit { width: 100%; text-align: center; }
}
</style>

<template>
  <div class="login-page">
    <div class="container">
      <div class="login-wrapper">
        <!-- Logo Section -->
        <div class="logo-section">
          <div class="logo-text">ICE</div>
          <p class="welcome-text">{{ isLogin ? 'Welcome Back!' : 'Create Account' }}</p>
        </div>

        <!-- Tab Toggle -->
        <div class="tab-toggle">
          <button 
            :class="['tab-btn', { active: isLogin }]" 
            @click="isLogin = true"
          >
            Login
          </button>
          <button 
            :class="['tab-btn', { active: !isLogin }]" 
            @click="isLogin = false"
          >
            Register
          </button>
        </div>

        <!-- Login Form -->
        <form v-if="isLogin" @submit.prevent="handleLogin" class="auth-form">
          <div class="form-group">
            <label for="login-email">Email</label>
            <input 
              type="email" 
              id="login-email" 
              v-model="loginForm.email" 
              placeholder="your@email.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="login-password">Password</label>
            <input 
              type="password" 
              id="login-password" 
              v-model="loginForm.password" 
              placeholder="••••••••"
              required
            />
          </div>

          <div class="form-options">
            <label class="checkbox-label">
              <input type="checkbox" v-model="rememberMe" />
              <span>Remember me</span>
            </label>
            <a href="#" class="forgot-link">Forgot Password?</a>
          </div>

          <button type="submit" class="btn-submit">Login</button>

          <div v-if="false" class="divider">
            <span>or continue with</span>
          </div>

          <div v-if="false" class="social-buttons">
            <button type="button" class="social-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button type="button" class="social-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
        </form>

        <!-- Register Form -->
        <form v-else @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label for="register-name">Full Name</label>
            <input 
              type="text" 
              id="register-name" 
              v-model="registerForm.name" 
              placeholder="John Doe"
              required
            />
          </div>

          <div class="form-group">
            <label for="register-email">Email</label>
            <input 
              type="email" 
              id="register-email" 
              v-model="registerForm.email" 
              placeholder="your@email.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="register-phone">Phone Number</label>
            <input 
              type="tel" 
              id="register-phone" 
              v-model="registerForm.phone" 
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div class="form-group">
            <label for="register-password">Password</label>
            <input 
              type="password" 
              id="register-password" 
              v-model="registerForm.password" 
              placeholder="••••••••"
              required
            />
          </div>

          <div class="form-group">
            <label for="register-confirm">Confirm Password</label>
            <input 
              type="password" 
              id="register-confirm" 
              v-model="registerForm.confirmPassword" 
              placeholder="••••••••"
              required
            />
          </div>

          <label class="checkbox-label terms">
            <input type="checkbox" v-model="acceptTerms" required />
            <span>I agree to the <a href="#">Terms & Conditions</a></span>
          </label>

          <button type="submit" class="btn-submit">Create Account</button>

          <div v-if="false" class="divider">
            <span>or continue with</span>
          </div>

          <div v-if="false" class="social-buttons">
            <button type="button" class="social-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>
            <button type="button" class="social-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isLogin = ref(true)
const rememberMe = ref(false)
const acceptTerms = ref(false)

const loginForm = ref({
  email: '',
  password: ''
})

const registerForm = ref({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const handleLogin = () => {
  console.log('Login:', loginForm.value)
  // Add your login logic here
  alert('Login functionality will be implemented')
}

const handleRegister = () => {
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    alert('Passwords do not match!')
    return
  }
  console.log('Register:', registerForm.value)
  // Add your registration logic here
  alert('Registration functionality will be implemented')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: var(--bg);
  padding-block: 80px 100px;
}

.login-wrapper {
  max-width: 480px;
  margin: 0 auto;
  background: var(--surface);
  padding: 40px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

/* Logo Section */
.logo-section {
  text-align: center;
  margin-bottom: 32px;
}

.logo-text {
  font-size: 3rem;
  font-weight: 900;
  background: linear-gradient(135deg, #0D9488 0%, #0EA5E9 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 8px;
  margin-bottom: 8px;
}

.welcome-text {
  font-size: 1.25rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* Tab Toggle */
.tab-toggle {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  background: var(--bg);
  padding: 6px;
  border-radius: 50px;
}

.tab-btn {
  flex: 1;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 600;
  font-size: .95rem;
  transition: all var(--transition);
  color: var(--text-muted);
}

.tab-btn.active {
  background: var(--accent);
  color: white;
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
}

/* Form */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  font-size: .9rem;
  color: var(--text);
}

.form-group input {
  padding: 14px 16px;
  border: 2px solid var(--border);
  border-radius: 10px;
  font-size: .95rem;
  transition: all var(--transition);
  outline: none;
}

.form-group input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-light);
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: .9rem;
  color: var(--text);
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--accent);
}

.checkbox-label.terms {
  margin-top: -8px;
}

.checkbox-label a {
  color: var(--accent);
  text-decoration: underline;
}

.forgot-link {
  font-size: .9rem;
  color: var(--accent);
  font-weight: 600;
  transition: color var(--transition);
}

.forgot-link:hover {
  color: var(--accent-dark);
}

.btn-submit {
  padding: 14px 24px;
  background: var(--accent);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  transition: all var(--transition);
  box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
}

.btn-submit:hover {
  background: var(--accent-dark);
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(13, 148, 136, 0.4);
}

.btn-submit:active {
  transform: translateY(0);
}

/* Divider */
.divider {
  position: relative;
  text-align: center;
  margin: 8px 0;
}

.divider::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 100%;
  height: 1px;
  background: var(--border);
}

.divider span {
  position: relative;
  display: inline-block;
  padding: 0 16px;
  background: var(--surface);
  color: var(--text-muted);
  font-size: .85rem;
}

/* Social Buttons */
.social-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border: 2px solid var(--border);
  border-radius: 10px;
  font-weight: 600;
  font-size: .9rem;
  transition: all var(--transition);
  color: var(--text);
}

.social-btn:hover {
  border-color: var(--accent);
  background: var(--accent-light);
  transform: translateY(-2px);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .login-page {
    padding-block: 60px 120px;
  }

  .login-wrapper {
    padding: 32px 24px;
    margin: 0 16px;
  }

  .logo-text {
    font-size: 2.5rem;
    letter-spacing: 6px;
  }

  .welcome-text {
    font-size: 1.1rem;
  }

  .tab-btn {
    padding: 10px 20px;
    font-size: .9rem;
  }

  .form-group input {
    padding: 12px 14px;
  }

  .social-buttons {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .login-wrapper {
    padding: 24px 20px;
    margin: 0 12px;
  }

  .logo-text {
    font-size: 2rem;
    letter-spacing: 4px;
  }

  .form-options {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

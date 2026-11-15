<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center min-vh-100 p-3 p-md-4">
    <!-- Background Decor Glow -->
    <div class="login-glow-sphere" aria-hidden="true"></div>

    <div class="login-card p-4 p-md-5 rounded-4 shadow-lg w-100 position-relative z-10" style="max-width: 460px;">
      <!-- Brand & Header -->
      <div class="text-center mb-4">
        <NuxtLink to="/" class="d-inline-flex flex-column align-items-center gap-1 text-decoration-none mb-3">
          <div class="d-flex align-items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Leang Honghav"
              class="login-brand-logo login-logo-light"
            />
            <img
              src="/images/logo-white.png"
              alt="Leang Honghav"
              class="login-brand-logo login-logo-dark"
            />
            <span class="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-2 py-0.5 fs-8 fw-bold">CMS</span>
          </div>
          <span class="brand-badge">Portfolio Command Center</span>
        </NuxtLink>

        <h1 class="login-headline mb-1">Admin Sign In</h1>
        <p class="text-muted fs-7 mb-0">
          Enter your credentials to access the portfolio command center
        </p>
      </div>

      <!-- Error Alert Banner -->
      <div v-if="errorMessage" class="alert alert-danger py-2.5 px-3 rounded-3 d-flex align-items-center gap-2 fs-7 mb-4">
        <i class="bi bi-exclamation-triangle-fill flex-shrink-0 fs-6"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin">
        <div class="d-flex flex-column gap-3 mb-4">
          <!-- Email Field -->
          <div>
            <label class="form-label fw-bold fs-7 mb-1" for="adminEmail">Email Address</label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0 text-muted">
                <i class="bi bi-envelope"></i>
              </span>
              <input
                id="adminEmail"
                v-model="email"
                type="email"
                class="form-control border-start-0 ps-1"
                placeholder="admin@portfolio.com"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <!-- Password Field -->
          <div>
            <div class="d-flex align-items-center justify-content-between mb-1">
              <label class="form-label fw-bold fs-7 mb-0" for="adminPassword">Password</label>
              <button
                type="button"
                class="btn-text-muted fs-8 text-muted border-0 bg-transparent p-0"
                tabindex="-1"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'bi bi-eye-slash me-1' : 'bi bi-eye me-1'"></i>
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0 text-muted">
                <i class="bi bi-lock"></i>
              </span>
              <input
                id="adminPassword"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="form-control border-start-0 ps-1"
                placeholder="••••••••"
                autocomplete="current-password"
                required
              />
            </div>
          </div>

          <!-- Remember Me Checkbox -->
          <div class="d-flex align-items-center justify-content-between">
            <div class="form-check">
              <input
                id="rememberMe"
                v-model="rememberMe"
                class="form-check-input"
                type="checkbox"
              />
              <label class="form-check-label fs-8 text-muted" for="rememberMe">
                Keep me signed in for 7 days
              </label>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="btn-login-submit w-100 py-2.5 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 mb-3"
          :disabled="isLoading"
        >
          <i v-if="isLoading" class="bi bi-arrow-repeat spin-icon"></i>
          <i v-else class="bi bi-box-arrow-in-right fs-5"></i>
          <span>{{ isLoading ? 'Authenticating...' : 'Sign In to Dashboard' }}</span>
        </button>
      </form>

      <!-- Quick Demo Account Hint / Quick-Fill Box -->
      <div class="demo-account-box p-3 rounded-3 mb-3 border">
        <div class="d-flex align-items-center justify-content-between mb-1">
          <span class="fs-8 fw-bold text-uppercase text-muted">
            <i class="bi bi-key-fill text-orange me-1"></i> Default Admin Credentials
          </span>
          <button
            type="button"
            class="btn btn-sm btn-outline-warning py-0 px-2 rounded-pill fs-8 fw-semibold"
            @click="fillDemoCredentials"
          >
            Quick Fill
          </button>
        </div>
        <div class="fs-8 text-muted font-monospace">
          Email: <span class="text-dark fw-bold">admin@portfolio.com</span><br />
          Password: <span class="text-dark fw-bold">admin123</span>
        </div>
      </div>

      <!-- Back to Public Site Link -->
      <div class="text-center pt-2">
        <NuxtLink to="/" class="text-decoration-none fs-7 text-muted d-inline-flex align-items-center gap-1.5 hover-underline">
          <i class="bi bi-arrow-left"></i>
          <span>Return to Public Portfolio</span>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '~/composables/useAuth'

definePageMeta({
  layout: false,
})

const route = useRoute()
const router = useRouter()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const rememberMe = ref(true)
const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const fillDemoCredentials = () => {
  email.value = 'admin@portfolio.com'
  password.value = 'admin123'
  errorMessage.value = ''
}

const handleLogin = async () => {
  errorMessage.value = ''
  isLoading.value = true

  try {
    await login(email.value, password.value)

    // Redirect to requested redirect route or /admin
    const target = (route.query.redirect as string) || '/admin'
    await router.push(target)
  } catch (err: any) {
    errorMessage.value = err.message || 'Invalid email or password'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-wrapper {
  background-color: #f8f9fb;
  position: relative;
  overflow: hidden;
}

:global(.dark) .login-wrapper {
  background-color: #0c0c0e;
}

.login-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
}

.login-brand-logo {
  height: 24px;
  width: auto;
  max-width: 190px;
  object-fit: contain;
  display: block;
}

.login-logo-dark {
  display: none !important;
}

.login-logo-light {
  display: block !important;
}

:global(.dark) .login-logo-dark {
  display: block !important;
}

:global(.dark) .login-logo-light {
  display: none !important;
}

:global(.dark) .login-card {
  background-color: #141419;
  border-color: #262630;
  color: #f1f1f5;
}

.brand-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #e76f2b;
  color: #ffffff;
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  border-radius: 10px;
}

.brand-title {
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  color: #111827;
}

:global(.dark) .brand-title {
  color: #ffffff;
}

.txt-orange {
  color: #e76f2b;
}

.brand-badge {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: #6b7280;
}

.login-headline {
  font-family: var(--ff-syne), 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.65rem;
  color: #111827;
}

:global(.dark) .login-headline {
  color: #ffffff;
}

.btn-login-submit {
  background-color: #e76f2b;
  color: #ffffff;
  border: none;
  font-size: 0.95rem;
  box-shadow: 0 4px 14px rgba(231, 111, 43, 0.3);
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-login-submit:hover:not(:disabled) {
  background-color: #d25a17;
  transform: translateY(-1px);
}

.demo-account-box {
  background-color: rgba(231, 111, 43, 0.06);
  border-color: rgba(231, 111, 43, 0.2) !important;
}

.text-orange {
  color: #e76f2b;
}

.login-glow-sphere {
  position: absolute;
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(231, 111, 43, 0.12) 0%, rgba(231, 111, 43, 0) 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
}

.spin-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  100% {
    transform: rotate(360deg);
  }
}

.fs-7 { font-size: 0.85rem; }
.fs-8 { font-size: 0.75rem; }

.hover-underline:hover {
  text-decoration: underline !important;
  color: #e76f2b !important;
}

.form-control,
input {
  background-color: #ffffff !important;
  color: #000000 !important;
  border: 1.5px solid #d1d5db !important;
  font-weight: 500 !important;
}

.form-control:focus,
input:focus {
  background-color: #ffffff !important;
  color: #000000 !important;
  border-color: #e76f2b !important;
  box-shadow: 0 0 0 3px rgba(231, 111, 43, 0.25) !important;
}
</style>

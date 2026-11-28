<template>
  <div class="bg-[#f8f9fb] dark:bg-[#0c0c0e] relative overflow-hidden flex items-center justify-center min-h-screen p-4 md:p-6">
    <!-- Background Decor Glow -->
    <div
      class="absolute w-[480px] h-[480px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-1 bg-[radial-gradient(circle,rgba(231,111,43,0.12)_0%,rgba(231,111,43,0)_70%)]"
      aria-hidden="true"
    ></div>

    <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative z-10 max-w-[460px]">
      <!-- Brand & Header -->
      <div class="text-center mb-6">
        <NuxtLink to="/" class="inline-flex flex-col items-center gap-1 no-underline mb-4">
          <div class="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Leang Honghav"
              class="block dark:hidden h-[24px] w-auto max-w-[190px] object-contain"
            />
            <img
              src="/images/logo-white.png"
              alt="Leang Honghav"
              class="hidden dark:block h-[24px] w-auto max-w-[190px] object-contain"
            />
            <span class="bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30 rounded-full px-2 py-0.5 text-[0.75rem] font-bold">CMS</span>
          </div>
          <span class="text-[0.65rem] uppercase tracking-[0.08em] font-bold text-[#6b7280]">Portfolio Command Center</span>
        </NuxtLink>

        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.65rem] text-[#111827] dark:text-white mb-1">Admin Sign In</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-0">
          Enter your credentials to access the portfolio command center
        </p>
      </div>

      <!-- Error Alert Banner -->
      <div v-if="errorMessage" class="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 py-2.5 px-3 rounded-xl flex items-center gap-2 text-[0.85rem] mb-6">
        <i class="bi bi-exclamation-triangle-fill shrink-0 text-base"></i>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleLogin">
        <div class="flex flex-col gap-4 mb-6">
          <!-- Email Field -->
          <div>
            <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1" for="adminEmail">Email Address</label>
            <div class="flex items-stretch">
              <span class="inline-flex items-center px-3 bg-white border-[1.5px] border-r-0 border-[#d1d5db] rounded-l-lg text-[#6b7280]">
                <i class="bi bi-envelope"></i>
              </span>
              <input
                id="adminEmail"
                v-model="email"
                type="email"
                class="flex-1 min-w-0 bg-white text-black border-[1.5px] border-l-0 border-[#d1d5db] rounded-r-lg font-medium text-sm pr-3.5 py-2.5 pl-1 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none"
                placeholder="admin@portfolio.com"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <!-- Password Field -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0" for="adminPassword">Password</label>
              <button
                type="button"
                class="text-[0.75rem] text-[#6b7280] border-0 bg-transparent p-0 cursor-pointer hover:text-[#111827] dark:hover:text-white"
                tabindex="-1"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'bi bi-eye-slash mr-1' : 'bi bi-eye mr-1'"></i>
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
            <div class="flex items-stretch">
              <span class="inline-flex items-center px-3 bg-white border-[1.5px] border-r-0 border-[#d1d5db] rounded-l-lg text-[#6b7280]">
                <i class="bi bi-lock"></i>
              </span>
              <input
                id="adminPassword"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="flex-1 min-w-0 bg-white text-black border-[1.5px] border-l-0 border-[#d1d5db] rounded-r-lg font-medium text-sm pr-3.5 py-2.5 pl-1 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none"
                placeholder="••••••••"
                autocomplete="current-password"
                required
              />
            </div>
          </div>

          <!-- Remember Me Checkbox -->
          <div class="flex items-center justify-between">
            <label class="inline-flex items-center gap-2 cursor-pointer text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af]" for="rememberMe">
              <input
                id="rememberMe"
                v-model="rememberMe"
                class="w-4 h-4 accent-[#e76f2b] rounded cursor-pointer"
                type="checkbox"
              />
              <span>Keep me signed in for 7 days</span>
            </label>
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          class="bg-[#e76f2b] hover:bg-[#d25a17] hover:-translate-y-px text-white border-0 text-[0.95rem] shadow-[0_4px_14px_rgba(231,111,43,0.3)] cursor-pointer transition-all duration-200 w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 mb-4 disabled:opacity-60"
          :disabled="isLoading"
        >
          <i v-if="isLoading" class="bi bi-arrow-repeat animate-spin"></i>
          <i v-else class="bi bi-box-arrow-in-right text-lg"></i>
          <span>{{ isLoading ? 'Authenticating...' : 'Sign In to Dashboard' }}</span>
        </button>
      </form>

      <!-- Quick Demo Account Hint / Quick-Fill Box -->
      <div class="bg-[#e76f2b]/6 border border-[#e76f2b]/20 p-3 rounded-xl mb-4">
        <div class="flex items-center justify-between mb-1">
          <span class="text-[0.75rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af]">
            <i class="bi bi-key-fill text-[#e76f2b] mr-1"></i> Default Admin Credentials
          </span>
          <button
            type="button"
            class="border border-[#f59e0b] text-[#d97706] hover:bg-[#f59e0b] hover:text-black py-0.5 px-2.5 rounded-full text-[0.75rem] font-semibold bg-transparent cursor-pointer transition-colors"
            @click="fillDemoCredentials"
          >
            Quick Fill
          </button>
        </div>
        <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] font-mono">
          Email: <span class="text-[#111827] dark:text-white font-bold">admin@portfolio.com</span><br />
          Password: <span class="text-[#111827] dark:text-white font-bold">admin123</span>
        </div>
      </div>

      <!-- Back to Public Site Link -->
      <div class="text-center pt-2">
        <NuxtLink to="/" class="no-underline text-[0.85rem] text-[#6b7280] hover:underline inline-flex items-center gap-1.5">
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

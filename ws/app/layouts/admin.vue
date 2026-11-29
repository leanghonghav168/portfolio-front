<template>
  <div class="admin-shell flex min-h-screen bg-[#f8f9fb] dark:bg-[#0b0b0d] text-[#121316] dark:text-[#f1f1f5] font-[var(--ff-manrope)] transition-colors duration-300">
    <!-- Backdrop for mobile drawer -->
    <div
      v-if="isMobileMenuOpen"
      class="fixed inset-0 z-40 lg:hidden bg-black/60 backdrop-blur-[2px]"
      @click="isMobileMenuOpen = false"
    ></div>

    <!-- Left Admin Sidebar -->
    <aside
      :class="[
        'w-[270px] bg-white dark:bg-[#111114] border-r border-[#e5e7eb] dark:border-[#202026] flex flex-col shrink-0 z-50 transition-all duration-300 max-[991.98px]:fixed max-[991.98px]:inset-y-0 max-[991.98px]:left-0',
        isMobileMenuOpen ? 'max-[991.98px]:translate-x-0' : 'max-[991.98px]:-translate-x-full'
      ]"
    >
      <!-- Sidebar Brand Header -->
      <div class="flex items-center justify-between p-6 border-b border-[#e5e7eb] dark:border-[#202026]">
        <NuxtLink to="/admin" class="flex items-center gap-2 no-underline">
          <div class="flex flex-col gap-1">
            <div class="flex items-center gap-2">
              <img
                src="/images/logo.png"
                alt="Leang Honghav"
                class="block dark:hidden h-[22px] w-auto max-w-[175px] object-contain"
              />
              <img
                src="/images/logo-white.png"
                alt="Leang Honghav"
                class="hidden dark:block h-[22px] w-auto max-w-[175px] object-contain"
              />
              <span class="bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30 rounded-full px-2 py-0.5 text-[0.72rem] font-bold">CMS</span>
            </div>
            <span class="text-[0.72rem] text-[#6b7280] uppercase tracking-[0.05em] font-bold">Portfolio Command Center</span>
          </div>
        </NuxtLink>

        <!-- Close button on mobile -->
        <button
          type="button"
          class="bg-transparent border-0 text-inherit cursor-pointer min-[992px]:hidden"
          aria-label="Close Sidebar"
          @click="isMobileMenuOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- Live Backend Connection Status Pill -->
      <div class="px-6 py-4 border-b border-[#e5e7eb] dark:border-[#202026]">
        <div class="bg-[#f3f4f6] dark:bg-[#17171c] text-[0.8rem] flex items-center justify-between p-2 rounded-xl">
          <div class="flex items-center gap-2">
            <span
              :class="[
                'w-2 h-2 rounded-full',
                isConnected
                  ? 'bg-[#10b981] shadow-[0_0_8px_#10b981]'
                  : 'bg-[#f59e0b] shadow-[0_0_8px_#f59e0b]'
              ]"
            ></span>
            <span class="font-medium">
              {{ isConnected ? 'PostgreSQL API Online' : 'Local Fallback Mode' }}
            </span>
          </div>
          <button
            type="button"
            class="bg-transparent border-0 text-[#6b7280] cursor-pointer px-1 hover:text-[#111827] dark:hover:text-white"
            title="Check API Health"
            @click="verifyConnection"
          >
            <i :class="['bi bi-arrow-repeat inline-block', { 'animate-spin': isChecking }]"></i>
          </button>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 p-3 overflow-y-auto">
        <ul class="flex flex-col gap-1 list-none mb-0 p-0">
          <li v-for="item in navLinks" :key="item.path">
            <NuxtLink
              :to="item.path"
              :class="[
                'flex items-center gap-3 px-3 py-2.5 rounded-xl no-underline transition-all duration-200',
                isActiveRoute(item.path)
                  ? 'bg-[#e76f2b] text-white! shadow-[0_4px_12px_rgba(231,111,43,0.3)]'
                  : 'text-[#4b5563] dark:text-[#9ca3af] hover:bg-[#f3f4f6] dark:hover:bg-[#1a1a22] hover:text-[#111114] dark:hover:text-white'
              ]"
              @click="isMobileMenuOpen = false"
            >
              <i :class="['text-xl', item.icon, isActiveRoute(item.path) ? 'text-white' : '']"></i>
              <span class="font-semibold text-[0.95rem]">{{ item.label }}</span>
              <span v-if="item.badge" class="ml-auto text-xs font-bold">{{ item.badge }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Sidebar Footer User / External Link -->
      <div class="p-3 border-t border-[#e5e7eb] dark:border-[#202026] mt-auto flex flex-col gap-2">
        <!-- Current Logged In Admin Badge -->
        <div class="bg-[#f3f4f6] dark:bg-[#1a1a22] border border-[#e5e7eb] dark:border-[#262630] flex items-center gap-2.5 p-2 rounded-xl">
          <div class="w-8 h-8 rounded-full bg-[#e76f2b] text-white flex items-center justify-center font-bold text-[0.85rem] shrink-0">
            {{ user?.name ? user.name.charAt(0).toUpperCase() : 'A' }}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[#111827] dark:text-[#f9fafb] font-bold text-xs leading-tight truncate">{{ user?.name || 'Administrator' }}</div>
            <div class="text-[#6b7280] dark:text-[#9ca3af] text-[0.72rem] leading-tight truncate">{{ user?.email || 'admin@portfolio.com' }}</div>
          </div>
        </div>

        <NuxtLink
          to="/"
          target="_blank"
          class="bg-[#111114] dark:bg-[#24242e] text-white text-[0.875rem] flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl no-underline font-bold transition-all duration-200 hover:opacity-90 hover:-translate-y-px"
        >
          <span>View Live Portfolio</span>
          <i class="bi bi-arrow-up-right"></i>
        </NuxtLink>

        <!-- Logout Button -->
        <button
          type="button"
          class="bg-[#ef4444]/10 text-[#ef4444] hover:bg-[#ef4444] hover:text-white text-[0.85rem] flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl border-0 font-semibold transition-all duration-200 cursor-pointer"
          title="Sign out of Admin"
          @click="handleLogout"
        >
          <i class="bi bi-box-arrow-right"></i>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>

    <!-- Right Side: Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Admin Top Bar -->
      <header class="sticky top-0 bg-white/85 dark:bg-[#111114]/85 backdrop-blur-md flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb] dark:border-[#202026] z-30">
        <!-- Left: Mobile Menu Toggle & Breadcrumbs -->
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="bg-transparent border-0 text-inherit cursor-pointer min-[992px]:hidden"
            aria-label="Toggle Navigation"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <i class="bi bi-list text-2xl"></i>
          </button>

          <div>
            <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.9rem]">Admin /</span>
            <span class="font-[var(--ff-syne)] text-[1.1rem] font-bold ml-1">{{ currentSectionTitle }}</span>
          </div>
        </div>

        <!-- Right: Actions & Theme Switcher -->
        <div class="flex items-center gap-3">
          <!-- Logged in user pill in topbar -->
          <div class="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full bg-white dark:bg-[#1a1a22] border border-[#e5e7eb] dark:border-[#262630] text-[#111827] dark:text-[#f9fafb]">
            <span class="w-[22px] h-[22px] rounded-full bg-[#e76f2b] text-white flex items-center justify-center text-xs font-bold">
              {{ user?.name ? user.name.charAt(0).toUpperCase() : 'A' }}
            </span>
            <span class="text-xs font-bold">{{ user?.name || 'Admin' }}</span>
          </div>

          <!-- Availability Badge Status Preview -->
          <NuxtLink
            to="/admin/profile"
            class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full no-underline bg-[#ecfdf5] dark:bg-[#064e3b]/20 text-[#065f46] dark:text-[#34d399] border border-[#a7f3d0] dark:border-[#065f46]"
          >
            <span class="w-[7px] h-[7px] rounded-full bg-[#10b981] shadow-[0_0_6px_#10b981]"></span>
            <span class="font-semibold text-[0.85rem]">Available for Work</span>
          </NuxtLink>

          <!-- Theme Toggle -->
          <!-- <button
            type="button"
            class="w-10 h-10 border border-[#e5e7eb] dark:border-[#282832] bg-white dark:bg-[#17171c] text-[#111114] dark:text-[#f3f4f6] cursor-pointer transition-all duration-200 flex items-center justify-center rounded-full hover:border-[#e76f2b] hover:text-[#e76f2b]"
            :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            @click="toggleTheme"
          >
            <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'"></i>
          </button> -->

          <!-- Quick Sign Out in Topbar -->
          <button
            type="button"
            class="w-10 h-10 bg-white dark:bg-[#17171c] text-[#111114] dark:text-[#f3f4f6] cursor-pointer transition-all duration-200 flex items-center justify-center rounded-full border-0 hover:text-[#ef4444] hover:bg-[#ef4444]/12"
            title="Sign Out"
            @click="handleLogout"
          >
            <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </header>

      <!-- Main Slot Content -->
      <main class="p-6 lg:p-10 flex-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import { useAuth } from '~/composables/useAuth'

const route = useRoute()
const colorMode = useColorMode()
const { checkBackendHealth } = usePortfolioApi()
const { user, logout, fetchUser } = useAuth()

const isMobileMenuOpen = ref(false)
const isConnected = ref(false)
const isChecking = ref(false)

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(val: boolean) {
    colorMode.preference = val ? 'dark' : 'light'
  }
})

const toggleTheme = () => {
  isDark.value = !isDark.value
}

const verifyConnection = async () => {
  isChecking.value = true
  try {
    isConnected.value = await checkBackendHealth()
  } finally {
    setTimeout(() => {
      isChecking.value = false
    }, 400)
  }
}

onMounted(async () => {
  verifyConnection()
  await fetchUser()
})

const handleLogout = async () => {
  if (confirm('Are you sure you want to sign out of the Admin dashboard?')) {
    await logout()
  }
}

const navLinks = [
  { label: 'Overview', path: '/admin', icon: 'bi bi-grid-1x2-fill' },
  { label: 'Hero & Profile', path: '/admin/profile', icon: 'bi bi-person-badge-fill' },
  { label: 'Projects & Work', path: '/admin/projects', icon: 'bi bi-folder-fill' },
  { label: 'Skills & Tech', path: '/admin/skills', icon: 'bi bi-cpu-fill' },
  { label: 'Services', path: '/admin/services', icon: 'bi bi-layers-fill' },
  { label: 'Experience & Edu', path: '/admin/experience', icon: 'bi bi-mortarboard-fill' },
  { label: 'SEO & Metadata', path: '/admin/seo', icon: 'bi bi-globe-americas' },
  { label: 'Contact Us', path: '/admin/contact', icon: 'bi bi-telephone-fill' },
  { label: 'Messages Inbox', path: '/admin/messages', icon: 'bi bi-envelope-fill' },
]

const isActiveRoute = (path: string) => {
  if (path === '/admin') {
    return route.path === '/admin'
  }
  return route.path.startsWith(path)
}

const currentSectionTitle = computed(() => {
  const current = navLinks.find(item => isActiveRoute(item.path))
  return current ? current.label : 'Dashboard'
})
</script>

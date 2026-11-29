<template>
  <header
    :class="[
      'w-full border-b border-black/10 dark:border-white/10 transition-all duration-700',
      isScrolled
        ? 'fixed top-0 left-0 z-99 bg-white dark:bg-[#0f0e0e] shadow-[0_-31px_32px_9px_#f4f4f4] dark:shadow-none animate-slide-down'
        : 'relative z-9'
    ]"
  >
    <div class="mx-auto w-full px-3 max-w-5xl">
      <div class="flex flex-wrap items-center justify-between transition-all duration-700 w-full relative">
        <!-- Logo -->
        <div class="h-full flex items-end">
          <NuxtLink to="/" class="inline-flex items-center" aria-label="Leang Honghav Home">
            <img
              src="/images/logo.png"
              alt="Leang Honghav"
              class=" h-full w-auto max-w-[170px] md:max-w-[220px] object-cover transition-all duration-200 hover:scale-[1.02]"
            />
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden min-[992px]:block">
          <ul class="flex items-end max-[1600px]:gap-x-[13px] max-[1399px]:gap-x-[14px]">
            <li v-for="(item, idx) in navItems" :key="idx" class="relative transition-all duration-400 group">
              <NuxtLink
                :to="item.href"
                class="block font-[var(--ff-syne)] text-[16px] font-bold leading-[162%] capitalize px-[29px] py-[40px] max-[1600px]:p-4 max-[1399px]:text-[14px] max-[1399px]:px-[10px] max-[1399px]:py-4 max-[1199px]:px-1 hover:text-[#ff6b00] transition-colors duration-300"
              >
                {{ item.label }}
              </NuxtLink>
              <ul
                v-if="item.subMenu"
                class="absolute top-full left-0 w-[250px] z-999 p-[5px] bg-white dark:bg-[#1d1c1c] shadow-[0_-1px_34px_rgba(0,0,0,0.15)] opacity-0 invisible translate-y-[55px] transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:visible group-hover:translate-y-[25px]"
              >
                <span
                  aria-hidden="true"
                  class="absolute -top-[18px] left-[26px] w-[28px] h-[20px] bg-white dark:bg-[#1d1c1c] [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"
                ></span>
                <li
                  v-for="(sub, subIdx) in item.subMenu"
                  :key="subIdx"
                  class="transition-all duration-400 not-last:border-b not-last:border-[#d9d9d9] dark:not-last:border-white/10"
                >
                  <NuxtLink
                    :to="sub.href"
                    class="block w-full capitalize font-normal text-[16px] text-[#0f0e0e] dark:text-white p-[10px] m-[1px] rounded-[8px] transition-all duration-400 hover:text-[#ff6b00] hover:pl-5"
                  >
                    {{ sub.label }}
                  </NuxtLink>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <!-- Mobile Navigation Drawer -->
        <div class="block min-[992px]:hidden">
          <ul
            :class="[
              'fixed top-[54px] left-0 w-full mt-5 z-999 p-[15px] bg-white dark:bg-[#0f0e0e] max-h-[calc(100vh-130px)] overflow-y-auto origin-top transition-all duration-400 ease-in-out shadow-lg',
              mobileNavOpen ? 'opacity-100 visible scale-y-100' : 'opacity-0 invisible scale-y-0 pointer-events-none'
            ]"
          >
            <li
              v-for="(item, idx) in navItems"
              :key="idx"
              class="w-full rounded-[2px] border-b border-[#aab5c8]/50"
            >
              <NuxtLink
                :to="item.href"
                class="block px-[10px] pt-2 pb-[6px] font-[var(--ff-syne)] text-[14px] font-bold capitalize hover:text-[#ff6b00]"
                @click="mobileNavOpen = false"
              >
                {{ item.label }}
              </NuxtLink>
              <ul v-if="item.subMenu" class="p-[5px]">
                <li v-for="(sub, subIdx) in item.subMenu" :key="subIdx">
                  <NuxtLink
                    :to="sub.href"
                    class="block w-full px-2 py-[5px] m-[1px] rounded-[8px] text-[14px] font-medium capitalize text-[#0f0e0e] dark:text-white hover:text-[#ff6b00] hover:pl-5 transition-all duration-300"
                    @click="mobileNavOpen = false"
                  >
                    {{ sub.label }}
                  </NuxtLink>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <!-- Right Side Menu Components -->
        <div class="flex items-end gap-4 pr-3 min-[1400px]:pr-0">
          <!-- Dark / Light Mode Toggle Button -->
          <!-- <button
            type="button"
            class="w-11 h-11 rounded-full border border-black/10 dark:border-white/10 bg-[#f3f3f3] dark:bg-white/10 text-[#0f0e0e] dark:text-white cursor-pointer text-[18px] transition-all duration-300 flex items-center justify-center hover:bg-[#ff6b00] hover:text-white hover:border-[#ff6b00] hover:scale-105"
            :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            @click="toggleTheme"
          >
            <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'"></i>
          </button> -->

          <!-- Let's Talk CTA -->
          <!-- <a
            href="#contact"
            class="hidden min-[1200px]:flex items-center font-[var(--ff-syne)] text-[16px] font-bold leading-[162%] capitalize transition-all duration-400 cursor-pointer hover:text-[#ff6b00] min-[1400px]:py-[38px] min-[1400px]:px-10 min-[1400px]:border-l min-[1400px]:border-black/10 dark:min-[1400px]:border-white/10"
          >
            <span>Let's Talk&nbsp;</span>
            <span><i class="bi bi-arrow-up-right"></i></span>
          </a> -->

          <!-- Mobile Toggle Hamburger -->
          <div
            class="relative w-[31px] h-[20px] min-[992px]:hidden cursor-pointer"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            <span
              :class="[
                'absolute left-0 top-0 w-full h-[2px] inline-block transition-all duration-300 bg-[#0f0e0e] dark:bg-white',
                mobileNavOpen ? 'rotate-45 translate-x-[3px] translate-y-[9px]' : ''
              ]"
            ></span>
            <span
              :class="[
                'absolute left-0 top-[44%] w-full h-[2px] inline-block transition-all duration-300 bg-[#0f0e0e] dark:bg-white',
                mobileNavOpen ? 'opacity-0' : ''
              ]"
            ></span>
            <span
              :class="[
                'absolute left-0 bottom-0 w-full h-[2px] inline-block transition-all duration-300 bg-[#0f0e0e] dark:bg-white',
                mobileNavOpen ? '-rotate-45 translate-x-[3px] -translate-y-[9px]' : ''
              ]"
            ></span>
          </div>

          <!-- Off-canvas Sidebar Trigger -->
          <!-- <div
            class="w-[110px] h-[103px] max-[1199px]:w-[60px] max-[1199px]:h-[73px] flex items-center justify-center bg-[#0f0e0e] dark:bg-white/10 cursor-pointer"
            @click="$emit('open-sidebar')"
          >
            <div class="w-5 h-[2px] rounded-[3px] bg-white relative ml-1.5 before:content-[''] before:absolute before:w-5 before:h-[2px] before:rounded-[3px] before:bg-white before:right-1.5 before:-top-[9px] after:content-[''] after:absolute after:w-5 after:h-[2px] after:rounded-[3px] after:bg-white after:right-1.5 after:top-[9px]"></div>
          </div> -->
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { navItems } from '~/model'

defineEmits(['open-sidebar'])

const colorMode = useColorMode()

const isScrolled = ref(false)
const mobileNavOpen = ref(false)

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(val: boolean) {
    colorMode.preference = val ? 'dark' : 'light'
  }
})

const handleScroll = () => {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 105
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  syncClasses(isDark.value)
}

const syncClasses = (dark: boolean) => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', dark)
    document.body.classList.toggle('dark', dark)
  }
}

watch(
  () => colorMode.value,
  (val) => {
    syncClasses(val === 'dark')
  },
  { immediate: true }
)

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    syncClasses(colorMode.value === 'dark')
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

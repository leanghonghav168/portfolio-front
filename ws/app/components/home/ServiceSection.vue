<template>
  <section id="services" class="bg-black text-white min-h-screen flex items-center justify-center relative overflow-hidden py-[60px] md:py-[80px] transition-colors duration-300">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative z-1">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <h2 class="font-[var(--ff-syne)] text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.25] text-white! tracking-[-0.02em] max-w-[820px] mx-auto">
          My <span class="text-[#f3c442]">Special Service</span> For your Website Development
        </h2>
      </div>

      <!-- Empty State -->
      <div
        v-if="services.length === 0"
        class="border border-dashed border-white/15 bg-[#0d0d0e] rounded-[24px] py-12 px-6 text-center"
      >
        <i class="bi bi-layers text-4xl text-[#f3c442] block mb-3"></i>
        <h3 class="font-[var(--ff-syne)] text-[22px] font-bold text-white! mb-2">No Services Listed Yet</h3>
        <p class="font-[var(--ff-manrope)] text-[15px] text-white/70 max-w-[440px] mx-auto mb-0">
          Services added in your Admin CMS will be displayed here.
        </p>
      </div>

      <!-- Service Cards Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 min-[992px]:grid-cols-3 gap-6 justify-center">
        <div
          v-for="(service, index) in services"
          :key="index"
        >
          <div class="group bg-[#0d0d0e] border border-white/10 rounded-[24px] px-6 py-[30px] md:px-8 md:pt-[38px] md:pb-[42px] h-full flex flex-col items-start justify-start transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] box-border hover:-translate-y-2 hover:border-[#f3c442] hover:bg-[#141416] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)]">
            <!-- Icon Bubble -->
            <div class="w-[56px] h-[56px] rounded-full bg-[#1f1f23] text-white flex items-center justify-center mb-[30px] transition-all duration-300 border border-white/8 group-hover:bg-[#f3c442] group-hover:text-black group-hover:border-[#f3c442] group-hover:scale-[1.08]">
              <!-- Yin-Yang Icon for Brand Identity -->
              <svg
                v-if="service.iconType === 'yinyang'"
                class="w-[26px] h-[26px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 0 1 0-16 4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 0-4 4 4 4 0 0 0 4 4zm0-14a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm0 8a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/>
              </svg>

              <!-- Vector / Bounding Box Icon for Website Design -->
              <svg
                v-else-if="service.iconType === 'layout'"
                class="w-[26px] h-[26px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="3" y="3" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
                <rect x="16" y="3" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
                <rect x="3" y="16" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
                <rect x="16" y="16" width="5" height="5" rx="1" fill="currentColor" stroke="none" />
                <line x1="8" y1="5.5" x2="16" y2="5.5" />
                <line x1="8" y1="18.5" x2="16" y2="18.5" />
                <line x1="5.5" y1="8" x2="5.5" y2="16" />
                <line x1="18.5" y1="8" x2="18.5" y2="16" />
              </svg>

              <!-- Layers / Stack Icon for Application Design -->
              <svg
                v-else-if="service.iconType === 'layers'"
                class="w-[26px] h-[26px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" fill="currentColor" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>

              <!-- Default Fallback Icon -->
              <i v-else :class="service.iconClass || 'bi bi-lightning-charge'"></i>
            </div>

            <!-- Card Title -->
            <h3 class="font-[var(--ff-syne)] text-[22px] font-bold text-white! mb-[14px] leading-[1.3] tracking-[-0.01em]">
              {{ service.title }}
            </h3>

            <!-- Card Description -->
            <p class="font-[var(--ff-manrope)] text-[15px] font-normal leading-[1.65] text-white/70 transition-colors duration-300 mb-0 group-hover:text-white/90">
              {{ service.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Service } from '~/model'

withDefaults(
  defineProps<{
    services?: Service[]
  }>(),
  {
    services: () => []
  }
)
</script>

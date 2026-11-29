<template>
  <section id="about" class="bg-[#0c0c0e] text-white min-h-screen flex items-center relative overflow-hidden py-12 lg:py-20 transition-colors duration-300">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative z-1">
      <!-- Empty State -->
      <div
        v-if="!hasAbout"
        class="border border-dashed border-white/15 rounded-[24px] py-16 px-6 text-center"
      >
        <i class="bi bi-person-badge text-4xl text-[#f3c442] block mb-3"></i>
        <h2 class="font-[var(--ff-syne)] text-2xl font-bold text-white! mb-2">About Section Empty</h2>
        <p class="font-[var(--ff-manrope)] text-[15px] text-white/70 max-w-[460px] mx-auto mb-0">
          Add your headline, bio, portrait, and specialties from the Admin CMS to showcase your background here.
        </p>
      </div>

      <!-- Populated About Content -->
      <div v-else class="grid grid-cols-1 min-[992px]:grid-cols-12 items-center">
        <!-- Left Column: Portrait with Badge & Sparkle -->
        <div class="col-span-1 min-[992px]:col-span-5 mb-12 min-[992px]:mb-0 flex justify-center min-[992px]:justify-start">
          <div class="max-w-[320px] min-[992px]:max-w-[380px] w-full relative">
            <!-- Decorative Star / Sparkle Accent -->
            <div class="hidden min-[992px]:block absolute -left-[28px] top-[42%] animate-float-sparkle z-2" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#f3c442">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"/>
              </svg>
            </div>

            <!-- Portrait Image Card -->
            <div class="w-full aspect-[4/5] rounded-[24px] overflow-hidden relative bg-[#161618]">
              <img
                v-if="about?.portraitImg"
                :src="about.portraitImg"
                :alt="about.bioText || 'About portrait'"
                class="w-full h-full object-cover block"
                loading="lazy"
              />
              <div
                v-else
                class="w-full h-full flex flex-col items-center justify-center border border-dashed border-white/15 rounded-[24px] text-white/40"
              >
                <i class="bi bi-image text-4xl mb-2"></i>
                <span class="text-sm">No portrait uploaded</span>
              </div>

              <!-- "Available for Work" Pill Badge -->
              <div
                v-if="about?.isAvailableForWork"
                class="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#f3c442] text-[#0a0a0b] rounded-full px-[18px] py-2 shadow-[0_10px_20px_-5px_rgba(243,196,66,0.4)] whitespace-nowrap z-3 inline-flex items-center gap-2"
              >
                <span class="font-[var(--ff-syne)] text-[13px] font-bold tracking-[-0.01em]">{{ about.availableBadgeText || 'Available for Work' }}</span>
                <span class="relative w-[10px] h-[10px] inline-flex items-center justify-center">
                  <span class="absolute w-full h-full rounded-full bg-[#15803d] opacity-75 animate-ping-dot"></span>
                  <span class="relative w-2 h-2 rounded-full bg-[#166534]"></span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Heading, Bio & Specialties -->
        <div class="col-span-1 min-[992px]:col-span-7 min-[992px]:pl-12">
          <div class="max-w-[680px]">
            <!-- Small Category Label -->
            <span class="font-[var(--ff-manrope)] text-[14px] font-semibold text-[#9ca3af] tracking-[0.04em] inline-block mb-4">
              {{ about?.categoryTag || 'About Me' }}
            </span>

            <!-- Main Headline -->
            <h2 v-if="about?.headline" class="font-[var(--ff-syne)] text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-[1.25] text-white! tracking-[-0.02em] mb-6">
              {{ about.headline }}
            </h2>

            <!-- Biography / Intro Paragraph -->
            <p v-if="about?.bioText" class="font-[var(--ff-manrope)] text-[15px] font-normal leading-[1.7] text-white/70 mb-6 min-[992px]:mb-12">
              {{ about.bioText }}
            </p>

            <!-- Specialties Grid in Two Columns -->
            <div v-if="about?.leftSpecialties?.length || about?.rightSpecialties?.length" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Left Column Specialties -->
              <div v-if="about?.leftSpecialties?.length">
                <ul class="flex flex-col gap-[14px] list-none mb-0 p-0">
                  <li
                    v-for="(item, idx) in about.leftSpecialties"
                    :key="idx"
                    class="group flex items-center font-[var(--ff-syne)] text-[16px] font-semibold text-white transition-all duration-250 cursor-default hover:translate-x-1 hover:text-[#f3c442]"
                  >
                    <span class="text-[#f3c442] text-[18px] font-bold leading-none mr-2.5 transition-transform duration-250 group-hover:translate-x-[3px]">→</span>
                    <span class="tracking-[-0.01em]">{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Right Column Specialties -->
              <div v-if="about?.rightSpecialties?.length">
                <ul class="flex flex-col gap-[14px] list-none mb-0 p-0">
                  <li
                    v-for="(item, idx) in about.rightSpecialties"
                    :key="idx"
                    class="group flex items-center font-[var(--ff-syne)] text-[16px] font-semibold text-white transition-all duration-250 cursor-default hover:translate-x-1 hover:text-[#f3c442]"
                  >
                    <span class="text-[#f3c442] text-[18px] font-bold leading-none mr-2.5 transition-transform duration-250 group-hover:translate-x-[3px]">→</span>
                    <span class="tracking-[-0.01em]">{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { AboutMe } from '~/model'

const props = withDefaults(
  defineProps<{
    about?: AboutMe | null
  }>(),
  {
    about: null
  }
)

const hasAbout = computed(() => {
  const a = props.about
  return Boolean(
    a &&
      (a.headline ||
        a.bioText ||
        a.portraitImg ||
        a.leftSpecialties?.length ||
        a.rightSpecialties?.length)
  )
})
</script>

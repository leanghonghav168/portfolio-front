<template>
  <section class="min-h-[520px] pt-4 pb-16 sm:pb-20 min-[992px]:pt-8 min-[992px]:pb-24 relative overflow-hidden dark:bg-[#0f0f12] dark:text-white">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
      <!-- Empty State -->
      <div
        v-if="!hasProfile"
        class="min-h-[440px] flex flex-col items-center justify-center text-center py-16 px-6"
      >
        <div class="w-16 h-16 rounded-full bg-[#feb83c]/20 text-[#0f0e0e] dark:text-[#feb83c] flex items-center justify-center text-2xl mb-4">
          <i class="bi bi-person-workspace"></i>
        </div>
        <h1 class="font-[var(--ff-syne)] text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold text-[#0f0e0e] dark:text-white mb-2">
          Hero Profile Not Configured
        </h1>
        <p class="font-[var(--ff-manrope)] text-[15px] text-[#555555] dark:text-[#9ca3af] max-w-[460px] mb-6">
          No profile information has been added yet. Sign in to the Admin CMS to add your name, role, portrait, and social links.
        </p>
        <NuxtLink
          to="/admin/profile"
          class="bg-[#0f0e0e] dark:bg-[#feb83c] text-white! dark:text-[#0f0e0e]! font-[var(--ff-manrope)] text-[14px] font-semibold px-[24px] py-[12px] rounded-[8px] inline-flex items-center gap-2 transition-all duration-300 no-underline hover:opacity-90"
        >
          <span>Configure Profile</span>
          <i class="bi bi-arrow-up-right"></i>
        </NuxtLink>
      </div>

      <!-- Populated Hero Grid -->
      <div v-else class="grid grid-cols-1 min-[992px]:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[480px]">
        <!-- Left Content Column -->
        <div class="col-span-1 min-[992px]:col-span-6 pt-8 pb-4 min-[992px]:py-12 z-2 min-w-0">
          <!-- Greeting line with dash and peace sign -->
          <div class="font-[var(--ff-manrope)] text-[16px] sm:text-[18px] font-semibold text-[#0f0e0e] dark:text-white flex items-center mb-4">
            <span class="inline-block w-[28px] h-[2px] bg-[#0f0e0e] dark:bg-white mr-2"></span>
            <span>{{ profile?.greeting || "Hello, I'm" }}</span>
            <span class="ml-2 text-xl">✌️</span>
          </div>

          <!-- Big Name with Accent Circle Behind First Letter -->
          <div v-if="profile?.firstName || profile?.lastName" class="inline-block relative mb-4 max-w-full">
            <!-- Amber Circle Accent Behind First Letter -->
            <span
              class="absolute top-[2px] -left-[8px] w-[58px] h-[58px] sm:w-[68px] sm:h-[68px] min-[992px]:w-[78px] min-[992px]:h-[78px] rounded-full bg-[#feb83c] z-1"
              aria-hidden="true"
            ></span>

            <h1 class="relative z-2 font-[var(--ff-syne)] text-[2.75rem] sm:text-[3.5rem] min-[992px]:text-[clamp(2.8rem,4.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-1.5px] text-[#0f0e0e] dark:text-white mb-0 break-words">
              {{ profile?.firstName }}<br />{{ profile?.lastName }}
            </h1>
          </div>

          <!-- Subtitle / Role -->
          <p v-if="profile?.role" class="font-[var(--ff-manrope)] text-[18px] font-medium text-[#2b2b2b] dark:text-[#a1a1aa] mb-6">
            {{ profile.role }}
          </p>

          <!-- Action Buttons -->
          <div class="flex items-center gap-4 mb-12">
            <a
              :href="profile?.talkCtaUrl || '#contact'"
              class="bg-[#0f0e0e] dark:bg-[#feb83c] text-white! dark:text-[#0f0e0e]! font-[var(--ff-manrope)] text-[14px] font-semibold px-[26px] py-[13px] rounded-[8px] inline-flex items-center gap-2 transition-all duration-300 no-underline hover:bg-[#262626] dark:hover:bg-[#f5a623] hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(0,0,0,0.15)]"
            >
              <span>Let's Talk</span>
              <i class="bi bi-arrow-up-right"></i>
            </a>

            <a
              :href="profile?.projectCtaUrl || '#portfolio'"
              class="bg-transparent text-[#0f0e0e]! dark:text-white! border border-[#0f0e0e]/30 dark:border-white/25 font-[var(--ff-manrope)] text-[14px] font-semibold px-[26px] py-[13px] rounded-[8px] inline-flex items-center gap-2 transition-all duration-300 no-underline hover:border-[#0f0e0e] dark:hover:border-white hover:bg-[#0f0e0e]/5 dark:hover:bg-white/8 hover:-translate-y-[2px]"
            >
              <span>My Project</span>
              <i class="bi bi-arrow-up-right"></i>
            </a>
          </div>

          <!-- Bottom Meta: Clients Count & Social Links -->
          <div v-if="profile?.clientsCount || profile?.socialLinks?.length" class="flex items-center flex-wrap gap-4 pt-2">
            <div v-if="profile?.clientsCount" class="font-[var(--ff-manrope)]">
              <span class="text-[20px] font-extrabold text-[#0f0e0e] dark:text-white mr-[6px]">{{ profile.clientsCount }}</span>
              <span class="text-[14px] text-[#555555] dark:text-[#9ca3af] font-medium">Worldwide client</span>
            </div>

            <span v-if="profile?.clientsCount && profile?.socialLinks?.length" class="text-[18px] opacity-40 text-[#555555] dark:text-white/20 hidden sm:inline">|</span>

            <div v-if="profile?.socialLinks?.length" class="flex items-center gap-4">
              <a
                v-for="social in profile.socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                class="text-[#0f0e0e]! dark:text-white! text-[16px] transition-all duration-250 inline-flex items-center justify-center hover:text-[#feb83c]! hover:-translate-y-[2px]"
                :title="social.name"
                :aria-label="social.ariaLabel || social.name"
              >
                <i :class="social.icon"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Right Visual / Portrait Column -->
        <div class="col-span-1 min-[992px]:col-span-6 relative text-center flex justify-center min-[992px]:justify-end items-center py-4 sm:py-6 z-1">
          <div class="max-w-[360px] sm:max-w-[420px] lg:max-w-[450px] w-full relative">
            <!-- Subtle Rotated Accent Backdrop -->
            <div
              class="absolute -inset-2.5 sm:-inset-3.5 rounded-[32px] bg-gradient-to-tr from-[#feb83c]/30 via-[#feb83c]/10 to-transparent dark:from-[#feb83c]/20 dark:via-white/5 -z-10 rotate-2 pointer-events-none"
              aria-hidden="true"
            ></div>

            <!-- Styled Portrait Frame -->
            <div class="w-full aspect-[4/4.3] rounded-[28px] overflow-hidden border border-black/10 dark:border-white/10 bg-gradient-to-b from-[#f6f6f7] to-[#e9eaee] dark:from-[#1b1b21] dark:to-[#121216] shadow-[0_24px_60px_-15px_rgba(15,14,14,0.16)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
              <img
                v-if="profile?.portraitImg"
                :src="profile.portraitImg"
                :alt="`${profile?.firstName || ''} ${profile?.lastName || ''} Portrait`.trim()"
                class="w-full h-full object-cover object-top block transition-transform duration-500 hover:scale-[1.03]"
                width="512"
                height="550"
              />
              <div
                v-else
                class="w-full h-full flex flex-col items-center justify-center text-[#9ca3af]"
              >
                <i class="bi bi-image text-5xl mb-2"></i>
                <span class="text-sm font-medium">No portrait image uploaded</span>
              </div>
            </div>

            <!-- Interactive Rotating Contact Badge (Bottom Right) -->
            <a
              href="#contact"
              class="group absolute -bottom-4 -right-2 sm:bottom-3 sm:right-3 z-10 no-underline"
              title="Contact Me"
            >
              <div class="w-[86px] h-[86px] rounded-full bg-[#0f0e0e] dark:bg-[#18181b] dark:border dark:border-white/15 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:scale-[1.08] relative">
                <!-- Circular Rotating Text SVG -->
                <svg viewBox="0 0 100 100" class="w-full h-full absolute top-0 left-0 animate-rotate-badge">
                  <path
                    id="heroBadgePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text font-size="9" font-weight="700" letter-spacing="2.6" fill="#ffffff">
                    <textPath href="#heroBadgePath" startOffset="0%">
                      • CONTACT ME • CONTACT ME 
                    </textPath>
                  </text>
                </svg>

                <!-- Center Down Arrow Circle -->
                <div class="w-[36px] h-[36px] rounded-full bg-[#feb83c] flex items-center justify-center text-[#0f0e0e] text-[16px] font-bold z-2 transition-colors duration-300 group-hover:bg-white">
                  <i class="bi bi-arrow-down"></i>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { HeroProfile } from '~/model'

const props = withDefaults(
  defineProps<{
    profile?: HeroProfile | null
  }>(),
  {
    profile: null
  }
)

const hasProfile = computed(() => {
  const p = props.profile
  return Boolean(p && (p.firstName || p.lastName || p.role || p.portraitImg))
})
</script>

<template>
  <section class="min-h-[520px] max-[991px]:pb-10 relative overflow-hidden dark:bg-[#0f0f12] dark:text-white">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
      <div class="grid grid-cols-1 min-[992px]:grid-cols-12 items-center min-h-[480px]">
        <!-- Left Content Column -->
        <div class="col-span-1 min-[992px]:col-span-6 py-12 z-2">
          <!-- Greeting line with dash and peace sign -->
          <div class="font-[var(--ff-manrope)] text-[18px] font-semibold text-[#0f0e0e] dark:text-white flex items-center mb-4">
            <span class="inline-block w-[28px] h-[2px] bg-[#0f0e0e] dark:bg-white mr-2"></span>
            <span>Hello, I'm</span>
            <span class="ml-2 text-xl">✌️</span>
          </div>

          <!-- Big Name with Accent Circle Behind First Letter -->
          <div class="inline-block relative mb-4">
            <!-- Amber Circle Accent Behind First Letter -->
            <span
              class="absolute top-[4px] -left-[8px] w-[65px] h-[65px] min-[992px]:w-[82px] min-[992px]:h-[82px] rounded-full bg-[#feb83c] z-1"
              aria-hidden="true"
            ></span>

            <h1 class="relative z-2 font-[var(--ff-syne)] text-[3.5rem] min-[992px]:text-[clamp(3.2rem,5.5vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-1.5px] text-[#0f0e0e] dark:text-white mb-0">
              {{ profile.firstName }}<br />{{ profile.lastName }}
            </h1>
          </div>

          <!-- Subtitle / Role -->
          <p class="font-[var(--ff-manrope)] text-[18px] font-medium text-[#2b2b2b] dark:text-[#a1a1aa] mb-6">
            {{ profile.role }}
          </p>

          <!-- Action Buttons -->
          <div class="flex items-center gap-4 mb-12">
            <a
              :href="profile.talkCtaUrl"
              class="bg-[#0f0e0e] dark:bg-[#feb83c] text-white! dark:text-[#0f0e0e]! font-[var(--ff-manrope)] text-[14px] font-semibold px-[26px] py-[13px] rounded-[8px] inline-flex items-center gap-2 transition-all duration-300 no-underline hover:bg-[#262626] dark:hover:bg-[#f5a623] hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(0,0,0,0.15)]"
            >
              <span>Let's Talk</span>
              <i class="bi bi-arrow-up-right"></i>
            </a>

            <a
              :href="profile.projectCtaUrl"
              class="bg-transparent text-[#0f0e0e]! dark:text-white! border border-[#0f0e0e]/30 dark:border-white/25 font-[var(--ff-manrope)] text-[14px] font-semibold px-[26px] py-[13px] rounded-[8px] inline-flex items-center gap-2 transition-all duration-300 no-underline hover:border-[#0f0e0e] dark:hover:border-white hover:bg-[#0f0e0e]/5 dark:hover:bg-white/8 hover:-translate-y-[2px]"
            >
              <span>My Project</span>
              <i class="bi bi-arrow-up-right"></i>
            </a>
          </div>

          <!-- Bottom Meta: Clients Count & Social Links -->
          <div class="flex items-center flex-wrap gap-4 pt-2">
            <div class="font-[var(--ff-manrope)]">
              <span class="text-[20px] font-extrabold text-[#0f0e0e] dark:text-white mr-[6px]">{{ profile.clientsCount }}</span>
              <span class="text-[14px] text-[#555555] dark:text-[#9ca3af] font-medium">Worldwide client</span>
            </div>

            <span class="text-[18px] opacity-40 text-[#555555] dark:text-white/20 hidden sm:inline">|</span>

            <div class="flex items-center gap-4">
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
        <div class="col-span-1 min-[992px]:col-span-6 relative text-center flex justify-center items-center py-6 z-1">
          <div class="max-w-[480px] w-full relative">
            <!-- Reference Art Image / Composition -->
            <img
              :src="profile.portraitImg"
              alt="Leang Honghav - Lead Product Designer Portrait"
              class="max-w-full w-full h-auto rounded-[20px] block"
              width="512"
              height="512"
            />

            <!-- Interactive Rotating Contact Badge (Bottom Right) -->
            <a
              href="#contact"
              class="group absolute bottom-[5px] right-[5px] min-[992px]:bottom-[12px] min-[992px]:right-[18px] z-5 no-underline"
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
import { heroProfileData } from '~/model'
import type { HeroProfile } from '~/model'

withDefaults(
  defineProps<{
    profile?: HeroProfile
  }>(),
  {
    profile: () => heroProfileData
  }
)
</script>

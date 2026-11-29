<template>
  <section id="experience" class="bg-white dark:bg-[#0c0c0e] text-[#0f0e0e] dark:text-white transition-colors duration-350 py-12 lg:py-20 relative overflow-hidden">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative z-1">
      <!-- Section Header -->
      <div class="grid grid-cols-1 min-[992px]:grid-cols-12 items-end mb-12 gap-6">
        <div class="col-span-1 min-[992px]:col-span-7">
          <!-- Small Category Tag -->
          <span class="font-[var(--ff-manrope)] text-[15px] font-bold text-[#e76f2b] tracking-[0.02em] inline-block mb-2">
            Resume & Experience
          </span>

          <!-- Main Headline with Signature Amber Circle Accent Behind 'Experience' -->
          <h2 class="font-[var(--ff-syne)] text-[clamp(2.4rem,4.2vw,3.4rem)] font-extrabold leading-[1.15] text-[#0f0e0e] dark:text-white tracking-[-0.02em] mb-0 transition-colors duration-350">
            Work
            <span class="relative inline-block">
              <span
                class="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] md:w-[58px] md:h-[58px] rounded-full bg-[#feb83c] z-1"
                aria-hidden="true"
              ></span>
              <span class="relative z-2">Experience</span>
            </span>
          </h2>
        </div>

        <!-- Filter Tabs & Actions -->
        <div class="col-span-1 min-[992px]:col-span-5 flex flex-wrap min-[992px]:justify-end items-center gap-3">
          <!-- Tab Navigation (Experience vs Education) -->
          <div class="bg-[#f3f4f6] dark:bg-[#16161a] border border-[#e5e7eb] dark:border-white/10 transition-all duration-300 inline-flex p-1 rounded-full">
            <button
              type="button"
              :class="[
                'font-[var(--ff-syne)] text-[13px] font-bold px-[18px] py-2 border-0 rounded-full cursor-pointer transition-all duration-250 whitespace-nowrap',
                activeTab === 'work'
                  ? 'bg-[#0f0e0e] dark:bg-white text-white dark:text-[#0f0e0e] shadow-[0_4px_12px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_12px_rgba(255,255,255,0.15)]'
                  : 'bg-transparent text-[#6b7280] hover:text-[#0f0e0e] dark:hover:text-white'
              ]"
              @click="activeTab = 'work'"
            >
              <i class="bi bi-briefcase mr-1.5"></i>
              <span>Experience</span>
            </button>
            <button
              type="button"
              :class="[
                'font-[var(--ff-syne)] text-[13px] font-bold px-[18px] py-2 border-0 rounded-full cursor-pointer transition-all duration-250 whitespace-nowrap',
                activeTab === 'education'
                  ? 'bg-[#0f0e0e] dark:bg-white text-white dark:text-[#0f0e0e] shadow-[0_4px_12px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_12px_rgba(255,255,255,0.15)]'
                  : 'bg-transparent text-[#6b7280] hover:text-[#0f0e0e] dark:hover:text-white'
              ]"
              @click="activeTab = 'education'"
            >
              <i class="bi bi-mortarboard mr-1.5"></i>
              <span>Education</span>
            </button>
          </div>

          <!-- Download CV CTA -->
          <a
            href="#"
            class="font-[var(--ff-manrope)] text-[13px] font-bold text-[#0f0e0e] dark:text-white border border-[#0f0e0e]/25 dark:border-white/25 rounded-full px-5 py-[9px] bg-transparent transition-all duration-300 no-underline inline-flex items-center gap-2 hover:bg-[#0f0e0e] hover:text-white! hover:border-[#0f0e0e] dark:hover:bg-[#feb83c] dark:hover:text-[#0f0e0e]! dark:hover:border-[#feb83c] dark:hover:shadow-[0_6px_18px_rgba(254,184,60,0.3)] hover:-translate-y-[2px]"
            title="Download Curriculum Vitae"
            @click.prevent="handleDownloadCV"
          >
            <span>Get CV</span>
            <i class="bi bi-arrow-down-circle"></i>
          </a>
        </div>
      </div>

      <!-- Experience Cards List -->
      <div class="flex flex-col gap-6">
        <!-- Work Experience Tab Content -->
        <template v-if="activeTab === 'work'">
          <div
            v-if="workExperiences.length === 0"
            class="border border-dashed border-[#d1d5db] dark:border-white/15 bg-[#f9fafb] dark:bg-[#141417] rounded-[24px] py-12 px-6 text-center"
          >
            <i class="bi bi-briefcase text-4xl text-[#e76f2b] block mb-3"></i>
            <h3 class="font-[var(--ff-syne)] text-[20px] font-bold text-[#0f0e0e] dark:text-white mb-1">No Work Experience Added Yet</h3>
            <p class="font-[var(--ff-manrope)] text-[14px] text-[#6b7280] dark:text-[#9ca3af] mb-0">
              Career roles added in the Admin CMS will appear here.
            </p>
          </div>
          <div
            v-for="item in workExperiences"
            :key="item.id"
            class="group bg-white dark:bg-[#141417] border border-[#e7e8eb] dark:border-white/8 rounded-[24px] px-5 py-6 md:px-9 md:py-8 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] relative hover:-translate-y-1 hover:border-[#0f0e0e] dark:hover:border-[#feb83c] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.5)]"
          >
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <!-- Left Column: Period Badge, Company & Location -->
              <div class="col-span-1 md:col-span-5 min-[992px]:col-span-4">
                <div>
                  <div class="flex items-center gap-2 mb-4">
                    <span class="font-[var(--ff-manrope)] text-[12px] font-extrabold tracking-[0.06em] uppercase px-[14px] py-[5px] rounded-full bg-[#f3f4f6] dark:bg-white/6 text-[#374151] dark:text-[#e5e7eb] border border-[#e5e7eb] dark:border-white/12 inline-block transition-all duration-300">
                      {{ item.period }}
                    </span>
                    <span v-if="item.isCurrent" class="inline-flex items-center relative text-[#15803d] dark:text-[#4ade80]">
                      <span class="w-2 h-2 rounded-full bg-[#22c55e] opacity-75 animate-ping-dot"></span>
                      <span class="w-[6px] h-[6px] rounded-full bg-[#16a34a] absolute left-[1px]"></span>
                      <span class="ml-1.5 font-bold text-[11px]">Current</span>
                    </span>
                  </div>

                  <h3 class="font-[var(--ff-syne)] text-[22px] font-bold text-[#0f0e0e] dark:text-white tracking-[-0.01em] mb-1 transition-colors duration-300">
                    {{ item.company }}
                  </h3>
                  <div class="font-[var(--ff-manrope)] text-[14px] text-[#6b7280] dark:text-[#9ca3af] flex items-center gap-2">
                    <span>
                      <i class="bi bi-geo-alt mr-1"></i>{{ item.location }}
                    </span>
                    <span class="opacity-40">•</span>
                    <span>{{ item.type }}</span>
                  </div>
                </div>
              </div>

              <!-- Right Column: Role Title, Summary, Key Achievements & Skills -->
              <div class="col-span-1 md:col-span-7 min-[992px]:col-span-8">
                <div class="min-[992px]:pl-4">
                  <div class="flex items-center justify-between mb-2">
                    <h4 class="font-[var(--ff-syne)] text-[clamp(1.2rem,2vw,1.45rem)] font-bold text-[#0f0e0e] dark:text-white tracking-[-0.01em] mb-0 transition-colors duration-300 group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]">
                      {{ item.role }}
                    </h4>
                    <span class="text-[20px] text-[#9ca3af] dark:text-[#6b7280] transition-all duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]" aria-hidden="true">
                      <i class="bi bi-arrow-up-right"></i>
                    </span>
                  </div>

                  <p class="font-[var(--ff-manrope)] text-[15px] leading-[1.65] text-[#4b5563] dark:text-white/70 mb-4 transition-colors duration-300">
                    {{ item.description }}
                  </p>

                  <!-- Key Achievements List with Golden Arrow Bullets -->
                  <ul v-if="item.highlights?.length" class="flex flex-col gap-2 list-none mb-4 p-0">
                    <li
                      v-for="(point, pIdx) in item.highlights"
                      :key="pIdx"
                      class="flex items-start font-[var(--ff-manrope)] text-[14px] leading-[1.5] text-[#374151] dark:text-white/82 transition-colors duration-300"
                    >
                      <span class="text-[#feb83c] font-extrabold text-[16px] leading-none shrink-0 mr-2 transition-transform duration-250 group-hover:translate-x-[2px]">→</span>
                      <span>{{ point }}</span>
                    </li>
                  </ul>

                  <!-- Technology Stack Badges -->
                  <div class="flex flex-wrap items-center gap-2 pt-1">
                    <span
                      v-for="(tech, tIdx) in item.skills"
                      :key="tIdx"
                      class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] transition-all duration-250 whitespace-nowrap border border-[#f3c442] dark:border-[#f3c442]/40 text-[#92400e] dark:text-[#f3c442] bg-[#fefce8] dark:bg-[#f3c442]/8 group-hover:border-[#feb83c] group-hover:-translate-y-[1px]"
                    >
                      {{ tech }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- Education & Credentials Tab Content -->
        <template v-else>
          <div
            v-if="educations.length === 0"
            class="border border-dashed border-[#d1d5db] dark:border-white/15 bg-[#f9fafb] dark:bg-[#141417] rounded-[24px] py-12 px-6 text-center"
          >
            <i class="bi bi-mortarboard text-4xl text-[#e76f2b] block mb-3"></i>
            <h3 class="font-[var(--ff-syne)] text-[20px] font-bold text-[#0f0e0e] dark:text-white mb-1">No Education Records Added Yet</h3>
            <p class="font-[var(--ff-manrope)] text-[14px] text-[#6b7280] dark:text-[#9ca3af] mb-0">
              Degrees and certifications added in the Admin CMS will appear here.
            </p>
          </div>
          <div
            v-for="edu in educations"
            :key="edu.id"
            class="group bg-white dark:bg-[#141417] border border-[#e7e8eb] dark:border-white/8 rounded-[24px] px-5 py-6 md:px-9 md:py-8 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] relative hover:-translate-y-1 hover:border-[#0f0e0e] dark:hover:border-[#feb83c] hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.5)]"
          >
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <!-- Left Column: Period Badge & Institution -->
              <div class="col-span-1 md:col-span-5 min-[992px]:col-span-4">
                <div>
                  <div class="mb-4">
                    <span class="font-[var(--ff-manrope)] text-[12px] font-extrabold tracking-[0.06em] uppercase px-[14px] py-[5px] rounded-full bg-[#f3f4f6] dark:bg-white/6 text-[#374151] dark:text-[#e5e7eb] border border-[#e5e7eb] dark:border-white/12 inline-block transition-all duration-300">
                      {{ edu.period }}
                    </span>
                  </div>
                  <h3 class="font-[var(--ff-syne)] text-[22px] font-bold text-[#0f0e0e] dark:text-white tracking-[-0.01em] mb-1 transition-colors duration-300">
                    {{ edu.institution }}
                  </h3>
                  <div class="font-[var(--ff-manrope)] text-[14px] text-[#6b7280] dark:text-[#9ca3af] flex items-center gap-2">
                    <span>
                      <i class="bi bi-geo-alt mr-1"></i>{{ edu.location }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Right Column: Degree, Field, Summary & Key Focus -->
              <div class="col-span-1 md:col-span-7 min-[992px]:col-span-8">
                <div class="min-[992px]:pl-4">
                  <div class="flex items-center justify-between mb-2">
                    <h4 class="font-[var(--ff-syne)] text-[clamp(1.2rem,2vw,1.45rem)] font-bold text-[#0f0e0e] dark:text-white tracking-[-0.01em] mb-0 transition-colors duration-300 group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]">
                      {{ edu.degree }}
                    </h4>
                    <span class="text-[20px] text-[#9ca3af] dark:text-[#6b7280] transition-all duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]" aria-hidden="true">
                      <i class="bi bi-arrow-up-right"></i>
                    </span>
                  </div>

                  <p class="font-[var(--ff-manrope)] text-[15px] leading-[1.65] text-[#4b5563] dark:text-white/70 mb-4 transition-colors duration-300">
                    {{ edu.description }}
                  </p>

                  <!-- Skills / Topics Studied -->
                  <div class="flex flex-wrap items-center gap-2 pt-1">
                    <span
                      v-for="(topic, oIdx) in edu.skills"
                      :key="oIdx"
                      class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] transition-all duration-250 whitespace-nowrap border border-[#f3c442] dark:border-[#f3c442]/40 text-[#92400e] dark:text-[#f3c442] bg-[#fefce8] dark:bg-[#f3c442]/8 group-hover:border-[#feb83c] group-hover:-translate-y-[1px]"
                    >
                      {{ topic }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { WorkExperience, Education } from '~/model'

withDefaults(
  defineProps<{
    workExperiences?: WorkExperience[]
    educations?: Education[]
  }>(),
  {
    workExperiences: () => [],
    educations: () => []
  }
)

const activeTab = ref<'work' | 'education'>('work')

const handleDownloadCV = () => {
  if (typeof window !== 'undefined') {
    alert('Thank you for your interest! The CV download has been initiated.')
  }
}
</script>

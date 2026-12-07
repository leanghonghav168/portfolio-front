<template>
  <section id="skills" class="bg-white dark:bg-[#0e0e10] transition-colors duration-300 relative py-14 lg:py-20 overflow-hidden" aria-label="Core Skills & Technologies">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
      <h2 class="sr-only">Core Skills & Technologies</h2>
      <div
        v-if="skills.length === 0"
        class="border border-dashed border-[#e7e8eb] dark:border-white/10 rounded-[24px] py-10 px-6 text-center text-[#6b7280] dark:text-[#9ca3af]"
      >
        <i class="bi bi-cpu text-3xl block mb-2"></i>
        <p class="font-[var(--ff-syne)] font-bold text-[#0f0e0e] dark:text-white mb-1">No Skills Added Yet</p>
        <p class="font-[var(--ff-manrope)] text-sm mb-0">Technical skills added in the Admin CMS will appear here.</p>
      </div>
      <div v-else class="relative w-full">
        <UCarousel
          :items="skills"
          class="w-full"
          :ui="{
            root: 'w-full overflow-hidden',
            viewport: 'overflow-hidden w-full py-2',
            container: 'flex flex-row items-center gap-5 ms-0 will-change-transform',
            item: 'flex flex-[0_0_auto] shrink-0 min-w-0 p-0 box-border basis-auto'
          }"
        >
          <template #default="{ item }">
            <div class="group w-[136px] h-[242px] rounded-full border border-[#e7e8eb] dark:border-white/8 bg-white dark:bg-[#161618] flex flex-col items-center justify-start pt-4 px-3 pb-6 box-border transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-grab active:cursor-grabbing select-none hover:-translate-y-[5px] hover:border-[#111827] dark:hover:border-white/40 hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.4)]">
              <!-- Top Circle Icon -->
              <div class="w-[76px] h-[76px] rounded-full bg-[#f3f4f6] dark:bg-[#242428] flex items-center justify-center mt-1 shrink-0 transition-all duration-300 group-hover:scale-[1.06]">
                <img
                  v-if="item.img"
                  :src="item.img"
                  :alt="item.name"
                  class="w-10 h-10 object-contain select-none pointer-events-none"
                  loading="lazy"
                  draggable="false"
                />
                <i v-else class="bi bi-code-slash text-2xl text-[#6b7280] dark:text-[#9ca3af]"></i>
              </div>

              <!-- Skill Meta: Percentage & Name -->
              <div class="flex flex-col items-center justify-center mt-7 text-center">
                <span class="font-[var(--ff-syne)] text-[22px] font-bold leading-[1.2] text-[#0f0e0e] dark:text-[#f9fafb] tracking-[-0.02em] transition-colors duration-300">
                  {{ item.percent }}
                </span>
                <span class="font-[var(--ff-syne)] text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6b7280] mt-1.5 transition-colors duration-300">
                  {{ item.name }}
                </span>
              </div>
            </div>
          </template>
        </UCarousel>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Skill } from '~/model'

withDefaults(
  defineProps<{
    skills?: Skill[]
  }>(),
  {
    skills: () => []
  }
)
</script>

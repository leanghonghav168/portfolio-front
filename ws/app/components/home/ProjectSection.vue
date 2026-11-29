<template>
  <section id="portfolio" class="bg-white dark:bg-[#0c0c0e] text-[#0f0e0e] dark:text-white transition-colors duration-300 py-12 lg:py-20 relative">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <!-- Small Category Tag -->
        <span class="font-[var(--ff-manrope)] text-[15px] font-bold text-[#e76f2b] tracking-[0.02em] inline-block mb-2">
          Portfolio
        </span>

        <!-- Large Title with Amber Circle Accent Behind 'work' -->
        <h2 class="font-[var(--ff-syne)] text-[clamp(2.4rem,4.2vw,3.4rem)] font-extrabold leading-[1.15] text-[#0f0e0e] dark:text-white tracking-[-0.02em] mb-0">
          My recent
          <span class="relative inline-block">
            <span
              class="absolute top-1/2 left-[28%] -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] md:w-[58px] md:h-[58px] rounded-full bg-[#feb83c] z-1"
              aria-hidden="true"
            ></span>
            <span class="relative z-2">work</span>
          </span>
        </h2>
      </div>

      <!-- Empty State -->
      <div
        v-if="allProjects.length === 0"
        class="border border-dashed border-[#d1d5db] dark:border-white/15 bg-[#f9fafb] dark:bg-white/4 rounded-[24px] py-14 px-6 text-center"
      >
        <i class="bi bi-folder2-open text-4xl text-[#e76f2b] block mb-3"></i>
        <h3 class="font-[var(--ff-syne)] text-[22px] font-bold text-[#0f0e0e] dark:text-white mb-2">No Projects Published Yet</h3>
        <p class="font-[var(--ff-manrope)] text-[15px] text-[#6b7280] dark:text-[#9ca3af] max-w-[440px] mx-auto mb-0">
          Showcase projects and case studies added in the Admin CMS will appear here.
        </p>
      </div>

      <!-- Project Cards Grid -->
      <div v-else class="grid grid-cols-1 min-[992px]:grid-cols-2 gap-6 justify-center">
        <div
          v-for="project in visibleProjects"
          :key="project.id"
        >
          <div class="transition-transform duration-350 hover:-translate-y-1 bg-gray-100 dark:bg-[#141417] p-4 rounded-lg">
            <!-- Card Thumbnail Container (clickable to open details) -->
            <div
              class="group w-full aspect-[16/9.8] rounded-lg bg-[#1a1a1e] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] cursor-pointer overflow-hidden mb-4 relative flex items-center justify-center"
              role="button"
              tabindex="0"
              :aria-label="`View details for ${project.title}`"
              @click="openProjectDetail(project)"
              @keydown.enter="openProjectDetail(project)"
              @keydown.space.prevent="openProjectDetail(project)"
            >
              <img
                v-if="project.img"
                :src="project.img"
                :alt="project.title"
                class="w-full h-full object-cover block transition-transform duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                loading="lazy"
              />
              <i v-else class="bi bi-image text-4xl text-white/30"></i>

              <!-- Hover Quick View Overlay Badge -->
              <div class="absolute inset-0 bg-[#0f0e0e]/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-3 flex items-center justify-center">
                <span class="font-[var(--ff-syne)] text-[13px] font-bold text-[#0f0e0e] bg-white dark:bg-[#feb83c] px-[18px] py-2 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.2)] translate-y-[6px] group-hover:translate-y-0 transition-transform duration-300 inline-flex items-center gap-2">
                  <i class="bi bi-eye"></i>
                  <span>View Details</span>
                </span>
              </div>
            </div>

            <!-- Tags Row (Categories & Technology Stack) -->
            <div class="flex flex-wrap items-center gap-2 mb-4">
              <!-- Primary Category Badges -->
              <span
                v-for="(tag, tIdx) in project.categoryTags"
                :key="`cat-${tIdx}`"
                class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] transition-all duration-250 whitespace-nowrap border border-[#d1d5db] dark:border-white/20 text-[#4b5563] dark:text-[#e5e7eb] bg-white dark:bg-white/4"
              >
                {{ tag }}
              </span>

              <!-- Technology Stack Badges -->
              <span
                v-for="(tech, sIdx) in project.techStack"
                :key="`tech-${sIdx}`"
                class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] transition-all duration-250 whitespace-nowrap border border-[#f3c442] dark:border-[#f3c442]/40 text-[#92400e] dark:text-[#f3c442] bg-[#fefce8] dark:bg-[#f3c442]/8"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Title & Up-Right Arrow (Button opening details) -->
            <button
              type="button"
              class="group text-left p-0 pt-1 bg-transparent border-0 w-full flex items-center justify-between cursor-pointer"
              @click="openProjectDetail(project)"
            >
              <h3 class="font-[var(--ff-syne)] text-[clamp(1.3rem,2.2vw,1.65rem)] font-bold tracking-[-0.01em] transition-colors duration-250 mb-0 group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]">
                {{ project.title }}
              </h3>
              <div
                class="text-[22px] font-bold leading-none text-[#0f0e0e] dark:text-white transition-all duration-300 ml-3 shrink-0 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-[#e76f2b] dark:group-hover:text-[#feb83c]"
                aria-hidden="true"
              >
                <i class="bi bi-arrow-up-right"></i>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom View All Button -->
      <div v-if="allProjects.length > 2" class="text-center mt-12 pt-2">
        <button
          type="button"
          class="group font-[var(--ff-syne)] text-[15px] font-bold bg-[#0f0e0e] dark:bg-white text-white dark:text-[#0f0e0e] border-0 rounded-[12px] px-7 py-3.5 md:px-12 md:py-4 max-w-[900px] w-full cursor-pointer transition-all duration-350 shadow-[0_4px_15px_rgba(0,0,0,0.08)] hover:bg-[#27272a] dark:hover:bg-[#f3f4f6] dark:hover:text-black hover:-translate-y-[2px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_10px_25px_rgba(255,255,255,0.15)] inline-flex items-center justify-center gap-2"
          @click="toggleShowAll"
        >
          <span>{{ showAll ? 'Show Less' : 'View All Project' }}</span>
          <i
            :class="[
              'bi text-[14px] transition-transform duration-250 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]',
              showAll ? 'bi-arrow-up' : 'bi-arrow-up-right'
            ]"
          ></i>
        </button>
      </div>
    </div>

    <!-- Interactive Project Detail Modal Popup -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300 ease-out"
        leave-active-class="transition-opacity duration-300 ease-in"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isModalOpen && selectedProject"
          class="fixed inset-0 bg-black/72 backdrop-blur-[8px] z-999999 overflow-y-auto flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`project-dialog-title-${selectedProject.id}`"
          @click.self="closeProjectDetail"
        >
          <div class="bg-white dark:bg-[#141417] text-[#0f0e0e] dark:text-white rounded-[24px] max-w-[820px] w-full m-auto shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-[#e7e8eb] dark:border-white/12 overflow-hidden relative transition-all duration-300">
            <!-- Close Button -->
            <button
              type="button"
              class="absolute top-5 right-5 w-[42px] h-[42px] rounded-full border border-[#0f0e0e]/10 dark:border-white/12 bg-white dark:bg-[#242428] text-[#0f0e0e] dark:text-white flex items-center justify-center text-[16px] cursor-pointer z-10 transition-all duration-250 shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:bg-[#0f0e0e] dark:hover:bg-[#feb83c] hover:text-white dark:hover:text-[#0f0e0e] hover:rotate-90"
              aria-label="Close project details"
              @click="closeProjectDetail"
            >
              <i class="bi bi-x-lg"></i>
            </button>

            <!-- Modal Content Body -->
            <div class="p-6 md:p-12">
              <!-- High-res Image Showcase -->
              <div
                v-if="selectedProject.img"
                class="w-full aspect-video rounded-[18px] bg-[#1a1a1e] border border-black/8 dark:border-white/10 overflow-hidden mb-6"
              >
                <img
                  :src="selectedProject.img"
                  :alt="selectedProject.title"
                  class="w-full h-full object-cover block"
                />
              </div>

              <!-- Tags Header Row -->
              <div class="flex flex-wrap items-center gap-2 mb-4">
                <span
                  v-for="(cat, cIdx) in selectedProject.categoryTags"
                  :key="`modal-cat-${cIdx}`"
                  class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] whitespace-nowrap border border-[#d1d5db] dark:border-white/20 text-[#4b5563] dark:text-[#e5e7eb] bg-white dark:bg-white/4"
                >
                  {{ cat }}
                </span>
                <span
                  v-for="(tech, tIdx) in selectedProject.techStack"
                  :key="`modal-tech-${tIdx}`"
                  class="font-[var(--ff-manrope)] text-[11px] font-bold uppercase rounded-full px-3 py-1 tracking-[0.04em] whitespace-nowrap border border-[#f3c442] dark:border-[#f3c442]/40 text-[#92400e] dark:text-[#f3c442] bg-[#fefce8] dark:bg-[#f3c442]/8"
                >
                  {{ tech }}
                </span>
              </div>

              <!-- Project Title & Subtitle -->
              <h2
                :id="`project-dialog-title-${selectedProject.id}`"
                class="font-[var(--ff-syne)] text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.02em] text-[#0f0e0e] dark:text-white mb-2"
              >
                {{ selectedProject.title }}
              </h2>
              <p v-if="selectedProject.subtitle" class="font-[var(--ff-manrope)] text-[16px] font-medium text-[#6b7280] dark:text-[#a1a1aa] leading-[1.5] mb-6">
                {{ selectedProject.subtitle }}
              </p>

              <!-- Project Metadata Strip (Client, Timeline, Role, Outcome) -->
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div v-if="selectedProject.client">
                  <div class="bg-[#f9fafb] dark:bg-white/4 border border-[#e5e7eb] dark:border-white/8 rounded-[14px] px-[14px] py-3 flex flex-col h-full">
                    <span class="font-[var(--ff-manrope)] text-[11px] font-bold tracking-[0.08em] text-[#9ca3af] mb-1">CLIENT</span>
                    <span class="font-[var(--ff-syne)] text-[14px] font-bold text-[#0f0e0e] dark:text-white leading-[1.3]">{{ selectedProject.client }}</span>
                  </div>
                </div>
                <div v-if="selectedProject.role">
                  <div class="bg-[#f9fafb] dark:bg-white/4 border border-[#e5e7eb] dark:border-white/8 rounded-[14px] px-[14px] py-3 flex flex-col h-full">
                    <span class="font-[var(--ff-manrope)] text-[11px] font-bold tracking-[0.08em] text-[#9ca3af] mb-1">ROLE</span>
                    <span class="font-[var(--ff-syne)] text-[14px] font-bold text-[#0f0e0e] dark:text-white leading-[1.3]">{{ selectedProject.role }}</span>
                  </div>
                </div>
                <div v-if="selectedProject.timeline">
                  <div class="bg-[#f9fafb] dark:bg-white/4 border border-[#e5e7eb] dark:border-white/8 rounded-[14px] px-[14px] py-3 flex flex-col h-full">
                    <span class="font-[var(--ff-manrope)] text-[11px] font-bold tracking-[0.08em] text-[#9ca3af] mb-1">TIMELINE</span>
                    <span class="font-[var(--ff-syne)] text-[14px] font-bold text-[#0f0e0e] dark:text-white leading-[1.3]">{{ selectedProject.timeline }}</span>
                  </div>
                </div>
                <div v-if="selectedProject.impact">
                  <div class="bg-[#f9fafb] dark:bg-white/4 border border-[#e5e7eb] dark:border-white/8 rounded-[14px] px-[14px] py-3 flex flex-col h-full">
                    <span class="font-[var(--ff-manrope)] text-[11px] font-bold tracking-[0.08em] text-[#9ca3af] mb-1">OUTCOME</span>
                    <span class="font-[var(--ff-syne)] text-[14px] font-bold text-[#e76f2b] dark:text-[#feb83c] leading-[1.3]">{{ selectedProject.impact }}</span>
                  </div>
                </div>
              </div>

              <!-- In-depth Description -->
              <div class="mb-6">
                <h4 class="font-[var(--ff-syne)] text-[18px] font-bold text-[#0f0e0e] dark:text-white mb-2">Project Overview</h4>
                <p class="font-[var(--ff-manrope)] text-[15px] leading-[1.7] text-[#4b5563] dark:text-white/75 mb-0">
                  {{ selectedProject.description }}
                </p>
              </div>

              <!-- Key Highlights & Architecture Deliverables -->
              <div v-if="selectedProject.deliverables?.length" class="mb-6">
                <h4 class="font-[var(--ff-syne)] text-[18px] font-bold text-[#0f0e0e] dark:text-white mb-3">Key Highlights & Architecture</h4>
                <ul class="flex flex-col gap-2 list-none mb-0 p-0">
                  <li
                    v-for="(item, dIdx) in selectedProject.deliverables"
                    :key="dIdx"
                    class="flex items-start font-[var(--ff-manrope)] text-[14px] leading-[1.55] text-[#374151] dark:text-white/82"
                  >
                    <span class="text-[#feb83c] font-extrabold text-[16px] leading-none mr-2.5 shrink-0">→</span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Action Buttons (Live Preview & Repository) -->
              <div class="flex flex-wrap items-center gap-3 pt-6 border-t border-[#e5e7eb] dark:border-white/8">
                <a
                  v-if="selectedProject.demoUrl && selectedProject.demoUrl !== '#'"
                  :href="selectedProject.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="bg-[#0f0e0e] dark:bg-[#feb83c] text-white! dark:text-[#0f0e0e]! font-[var(--ff-manrope)] text-[14px] font-bold px-6 py-3 rounded-[10px] transition-all duration-250 no-underline inline-flex items-center gap-2 hover:bg-[#27272a] dark:hover:bg-[#f5a623] dark:hover:shadow-[0_6px_18px_rgba(254,184,60,0.35)] hover:-translate-y-[2px]"
                >
                  <span>Live Preview</span>
                  <i class="bi bi-arrow-up-right"></i>
                </a>
                <a
                  v-if="selectedProject.repoUrl && selectedProject.repoUrl !== '#'"
                  :href="selectedProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="bg-transparent text-[#0f0e0e]! dark:text-white! border border-[#0f0e0e]/20 dark:border-white/25 font-[var(--ff-manrope)] text-[14px] font-bold px-[22px] py-3 rounded-[10px] transition-all duration-250 no-underline inline-flex items-center gap-2 hover:border-[#0f0e0e] dark:hover:border-white hover:bg-[#0f0e0e]/5 dark:hover:bg-white/8"
                >
                  <i class="bi bi-github"></i>
                  <span>Source Code</span>
                </a>
                <button
                  type="button"
                  class="bg-transparent border-0 font-[var(--ff-manrope)] text-[14px] font-semibold text-[#6b7280] hover:text-[#0f0e0e] dark:hover:text-white cursor-pointer px-4 py-2 transition-colors duration-200 ml-auto"
                  @click="closeProjectDetail"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { Project } from '~/model'

const props = withDefaults(
  defineProps<{
    projects?: Project[]
  }>(),
  {
    projects: () => []
  }
)

const showAll = ref(false)
const isModalOpen = ref(false)
const selectedProject = ref<Project | null>(null)

const allProjects = computed(() => props.projects)

const visibleProjects = computed(() => {
  return showAll.value ? allProjects.value : allProjects.value.slice(0, 2)
})

const toggleShowAll = () => {
  showAll.value = !showAll.value
}

const openProjectDetail = (project: Project) => {
  selectedProject.value = project
  isModalOpen.value = true
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

const closeProjectDetail = () => {
  isModalOpen.value = false
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isModalOpen.value) {
    closeProjectDetail()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  }
})
</script>

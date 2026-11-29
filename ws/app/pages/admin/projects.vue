<template>
  <div>
    <!-- Header Row -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Projects &amp; Case Studies</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Manage, update, and publish showcase projects displayed on your portfolio.</p>
      </div>

      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer hover:opacity-95"
        @click="openCreateModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add New Project</span>
      </button>
    </div>

    <!-- Search & Filter Bar -->
    <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-3 rounded-2xl mb-6 flex flex-wrap items-center justify-between gap-4">
      <div class="relative flex-1 max-w-[380px]">
        <i class="bi bi-search absolute top-1/2 left-4 -translate-y-1/2 text-[#6b7280]"></i>
        <input
          v-model="searchQuery"
          type="text"
          class="w-full rounded-full pl-11 pr-4 py-2.5 bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
          placeholder="Search projects by title, client, tech..."
        />
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] font-bold uppercase">Filter:</span>
        <button
          v-for="cat in availableCategories"
          :key="cat"
          type="button"
          :class="[
            'rounded-full px-3 py-1 text-[0.75rem] font-semibold border cursor-pointer transition-all duration-200',
            activeFilter === cat
              ? 'bg-[#e76f2b] border-[#e76f2b] text-white'
              : 'bg-[#f3f4f6] dark:bg-[#1a1a22] border-[#e5e7eb] dark:border-[#272733] text-[#4b5563] dark:text-[#9ca3af]'
          ]"
          @click="activeFilter = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Projects Grid / Empty State -->
    <div
      v-if="filteredProjects.length === 0"
      class="bg-white dark:bg-[#121217] border border-dashed border-[#d1d5db] dark:border-[#2a2a36] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]"
    >
      <i class="bi bi-folder2-open text-4xl text-[#e76f2b] block mb-3"></i>
      <h3 class="font-[var(--ff-syne)] font-bold text-xl text-[#111827] dark:text-white mb-1">No Projects Found</h3>
      <p class="text-[0.85rem] mb-5">
        {{ searchQuery || activeFilter !== 'ALL' ? 'No projects match the current search or filter.' : 'Start building your showcase by creating your first project.' }}
      </p>
      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openCreateModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add First Project</span>
      </button>
    </div>

    <div v-else class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div
        v-for="project in filteredProjects"
        :key="project.id"
      >
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] transition-all duration-200 hover:border-[#e76f2b] hover:-translate-y-0.5 p-6 rounded-2xl h-full flex flex-col justify-between">
          <div>
            <!-- Thumbnail & Badge -->
            <div class="h-[200px] bg-[#0c0c0e] relative rounded-xl overflow-hidden mb-4 flex items-center justify-center">
              <img
                v-if="project.img"
                :src="project.img"
                :alt="project.title"
                class="w-full h-full object-cover"
              />
              <i v-else class="bi bi-image text-3xl text-white/30"></i>
              <span class="bg-black/75 text-white text-[0.75rem] font-bold px-2 py-[3px] rounded-md backdrop-blur-xs absolute top-2.5 left-2.5">
                #{{ project.id }}
              </span>
            </div>

            <!-- Tags Row -->
            <div class="flex flex-wrap gap-1.5 mb-2">
              <span
                v-for="(cat, cIdx) in project.categoryTags"
                :key="cIdx"
                class="text-[0.7rem] font-bold px-2 py-0.5 rounded bg-[#e76f2b]/15 text-[#e76f2b]"
              >
                {{ cat }}
              </span>
              <span
                v-for="(tech, tIdx) in (project.techStack || []).slice(0, 3)"
                :key="tIdx"
                class="text-[0.7rem] font-semibold px-2 py-0.5 rounded bg-[#f3f4f6] dark:bg-[#1c1c24] text-[#374151] dark:text-[#d1d5db]"
              >
                {{ tech }}
              </span>
            </div>

            <!-- Title & Subtitle -->
            <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.3rem] mb-1">{{ project.title }}</h3>
            <p v-if="project.subtitle" class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-3">
              {{ project.subtitle }}
            </p>

            <p class="text-[0.85rem] text-[#6b7280] dark:text-[#9ca3af] mb-3 line-clamp-3">
              {{ project.description }}
            </p>

            <!-- Metadata Pills -->
            <div class="flex flex-wrap gap-3 text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] mb-3 pt-2 border-t border-[#e5e7eb] dark:border-[#22222a]">
              <span v-if="project.client"><strong>Client:</strong> {{ project.client }}</span>
              <span v-if="project.timeline"><strong>Timeline:</strong> {{ project.timeline }}</span>
              <span v-if="project.impact" class="text-[#16a34a] font-bold">{{ project.impact }}</span>
            </div>
          </div>

          <!-- Bottom Action Buttons -->
          <div class="flex items-center justify-between pt-3 border-t border-[#e5e7eb] dark:border-[#22222a] mt-3">
            <div class="flex items-center gap-2">
              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-8 h-8 rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] flex items-center justify-center text-[#4b5563] dark:text-[#9ca3af] no-underline text-[0.85rem] hover:bg-[#e76f2b] hover:text-white hover:border-[#e76f2b] transition-colors"
                title="Live Demo"
              >
                <i class="bi bi-box-arrow-up-right"></i>
              </a>
              <a
                v-if="project.repoUrl"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-8 h-8 rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] flex items-center justify-center text-[#4b5563] dark:text-[#9ca3af] no-underline text-[0.85rem] hover:bg-[#e76f2b] hover:text-white hover:border-[#e76f2b] transition-colors"
                title="GitHub Repo"
              >
                <i class="bi bi-github"></i>
              </a>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
                @click="openEditModal(project)"
              >
                <i class="bi bi-pencil mr-1"></i> Edit
              </button>
              <button
                type="button"
                class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
                @click="confirmDeleteProject(project.id)"
              >
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit / Create Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="isModalOpen = false"
    >
      <div class="max-w-[760px] bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close"
          @click="isModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <h2 class="font-[var(--ff-syne)] font-extrabold text-2xl mb-6">
          {{ editingProject.id ? 'Edit Project #' + editingProject.id : 'Create New Project' }}
        </h2>

        <form @submit.prevent="handleSaveProject">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
            <!-- Title -->
            <div class="col-span-1 md:col-span-7">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Project Title *</label>
              <input
                v-model="editingProject.title"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. Basinik Finance App"
                required
              />
            </div>

            <!-- Client -->
            <div class="col-span-1 md:col-span-5">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Client</label>
              <input
                v-model="editingProject.client"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. Basinik Capital Group"
              />
            </div>

            <!-- Subtitle -->
            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Subtitle / Pitch</label>
              <input
                v-model="editingProject.subtitle"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. Next-Generation Wealth Management & Real-Time Portfolio Intelligence"
              />
            </div>

            <!-- Thumbnail Image -->
            <div class="col-span-1 md:col-span-8">
              <AdminImageUploadField
                v-model="editingProject.img"
                label="Thumbnail Image"
                folder="projects"
                placeholder="/images/projects/basinik-finance.jpg"
                preview-shape="landscape"
                required
              />
            </div>

            <!-- Timeline -->
            <div class="col-span-1 md:col-span-4">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Timeline</label>
              <input
                v-model="editingProject.timeline"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. 3 Months (2024)"
              />
            </div>

            <!-- Category Tags (comma separated) -->
            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Category Tags (comma separated)</label>
              <input
                v-model="categoryTagsInput"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="APP, DEVELOPMENT, FINTECH"
              />
            </div>

            <!-- Tech Stack (comma separated) -->
            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Tech Stack (comma separated)</label>
              <input
                v-model="techStackInput"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Nuxt 3, Vue 3, PostgreSQL, Tailwind"
              />
            </div>

            <!-- Description -->
            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Overview Description</label>
              <textarea
                v-model="editingProject.description"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Describe the solution, customer problem, and architecture..."
              ></textarea>
            </div>

            <!-- Deliverables (one per line) -->
            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Key Deliverables (one per line)</label>
              <textarea
                v-model="deliverablesInput"
                rows="4"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Engineered an enterprise design system in Figma...&#10;Constructed real-time WebSocket charts..."
              ></textarea>
            </div>

            <!-- Demo URL & Repo URL -->
            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Live Demo URL</label>
              <input
                v-model="editingProject.demoUrl"
                type="url"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="https://example.com"
              />
            </div>

            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">GitHub Repository URL</label>
              <input
                v-model="editingProject.repoUrl"
                type="url"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="https://github.com/user/repo"
              />
            </div>
          </div>

          <div class="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-[#e5e7eb] dark:border-[#262630]">
            <button
              type="button"
              class="bg-[#6b7280] text-white hover:bg-[#4b5563] border-0 rounded-full px-5 py-2 text-sm font-semibold cursor-pointer transition-colors"
              @click="isModalOpen = false"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer disabled:opacity-60"
              :disabled="isSaving"
            >
              <span>{{ isSaving ? 'Saving...' : 'Save Project' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import type { Project } from '~/model'

definePageMeta({
  layout: 'admin'
})

const { fetchPortfolioBundle, saveProject, deleteProject } = usePortfolioApi()
const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const searchQuery = ref('')
const activeFilter = ref('ALL')
const isModalOpen = ref(false)
const isSaving = ref(false)

const availableCategories = ['ALL', 'APP', 'DEVELOPMENT', 'FINTECH', 'ECOMMERCE']

const editingProject = ref<Partial<Project>>({
  title: '',
  subtitle: '',
  client: '',
  timeline: '',
  role: '',
  impact: '',
  categoryTags: [],
  techStack: [],
  img: '',
  description: '',
  deliverables: [],
  demoUrl: '',
  repoUrl: '',
})

const categoryTagsInput = ref('')
const techStackInput = ref('')
const deliverablesInput = ref('')

const projectsList = computed(() => {
  return portfolioData.value?.projects || []
})

const filteredProjects = computed(() => {
  let list = projectsList.value

  if (activeFilter.value !== 'ALL') {
    list = list.filter(p =>
      (p.categoryTags || []).some(t => t.toUpperCase() === activeFilter.value)
    )
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        (p.client && p.client.toLowerCase().includes(q)) ||
        (p.techStack && p.techStack.some(t => t.toLowerCase().includes(q)))
    )
  }

  return list
})

const openCreateModal = () => {
  editingProject.value = {
    title: '',
    subtitle: '',
    client: '',
    timeline: '',
    role: '',
    impact: '',
    categoryTags: [],
    techStack: [],
    img: '',
    description: '',
    deliverables: [],
    demoUrl: '',
    repoUrl: '',
  }
  categoryTagsInput.value = ''
  techStackInput.value = ''
  deliverablesInput.value = ''
  isModalOpen.value = true
}

const openEditModal = (p: Project) => {
  editingProject.value = JSON.parse(JSON.stringify(p))
  categoryTagsInput.value = (p.categoryTags || []).join(', ')
  techStackInput.value = (p.techStack || []).join(', ')
  deliverablesInput.value = (p.deliverables || []).join('\n')
  isModalOpen.value = true
}

const handleSaveProject = async () => {
  isSaving.value = true
  try {
    editingProject.value.categoryTags = categoryTagsInput.value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    editingProject.value.techStack = techStackInput.value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    editingProject.value.deliverables = deliverablesInput.value
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean)

    // Send mutation to API
    await saveProject(editingProject.value)
    isModalOpen.value = false
    await refresh()
  } catch (err) {
    console.warn('API error, updated local state:', err)
    // Local fallback update for instant feedback
    if (portfolioData.value) {
      if (editingProject.value.id) {
        const idx = portfolioData.value.projects.findIndex(p => p.id === editingProject.value.id)
        if (idx !== -1) portfolioData.value.projects[idx] = editingProject.value as Project
      } else {
        const newId = Date.now()
        portfolioData.value.projects.unshift({
          ...editingProject.value,
          id: newId,
        } as Project)
      }
    }
    isModalOpen.value = false
  } finally {
    isSaving.value = false
  }
}

const confirmDeleteProject = async (id: number) => {
  if (confirm(`Are you sure you want to delete Project #${id}?`)) {
    try {
      await deleteProject(id)
      await refresh()
    } catch {
      if (portfolioData.value) {
        portfolioData.value.projects = portfolioData.value.projects.filter(p => p.id !== id)
      }
    }
  }
}
</script>

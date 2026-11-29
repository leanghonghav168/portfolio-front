<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Experience &amp; Education</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Manage your career history, corporate roles, degrees, and professional certifications.</p>
      </div>

      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openAddModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add {{ activeTab === 'work' ? 'Work Role' : 'Education' }}</span>
      </button>
    </div>

    <!-- Tab Toggle -->
    <ul class="flex flex-wrap gap-2 mb-6 p-1 rounded-full bg-[#f3f4f6] dark:bg-[#1a1a22] w-fit list-none">
      <li>
        <button
          type="button"
          :class="[
            'rounded-full text-[0.85rem] font-bold px-4 py-2 border-0 cursor-pointer transition-all',
            activeTab === 'work'
              ? 'bg-[#e76f2b] text-white shadow-sm'
              : 'bg-transparent text-[#4b5563] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white'
          ]"
          @click="activeTab = 'work'"
        >
          <i class="bi bi-briefcase mr-1.5"></i>
          Work Experience ({{ (portfolioData?.workExperiences || []).length }})
        </button>
      </li>
      <li>
        <button
          type="button"
          :class="[
            'rounded-full text-[0.85rem] font-bold px-4 py-2 border-0 cursor-pointer transition-all',
            activeTab === 'education'
              ? 'bg-[#e76f2b] text-white shadow-sm'
              : 'bg-transparent text-[#4b5563] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white'
          ]"
          @click="activeTab = 'education'"
        >
          <i class="bi bi-mortarboard mr-1.5"></i>
          Education &amp; Certs ({{ (portfolioData?.educations || []).length }})
        </button>
      </li>
    </ul>

    <!-- Work Experience List -->
    <div v-show="activeTab === 'work'" class="flex flex-col gap-4">
      <div
        v-if="!(portfolioData?.workExperiences || []).length"
        class="bg-white dark:bg-[#121217] border border-dashed border-[#d1d5db] dark:border-[#2a2a36] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]"
      >
        <i class="bi bi-briefcase text-4xl text-[#e76f2b] block mb-3"></i>
        <h3 class="font-[var(--ff-syne)] font-bold text-xl text-[#111827] dark:text-white mb-1">No Work Experience Added Yet</h3>
        <p class="text-[0.85rem] mb-5">Document your career roles, achievements, and skills.</p>
        <button
          type="button"
          class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
          @click="openAddModal"
        >
          <i class="bi bi-plus-circle"></i>
          <span>Add First Work Role</span>
        </button>
      </div>
      <div
        v-for="work in portfolioData?.workExperiences || []"
        :key="work.id"
        class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] transition-all duration-200 hover:border-[#e76f2b] hover:-translate-y-0.5 p-6 rounded-2xl"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-[#e76f2b] bg-[#e76f2b]/10 px-2.5 py-[3px] rounded-full text-[0.75rem] font-bold">{{ work.period }}</span>
            <span v-if="work.isCurrent" class="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[0.75rem] font-bold px-2 py-0.5 rounded-full">
              Current
            </span>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
              @click="openEditWorkModal(work)"
            >
              <i class="bi bi-pencil mr-1"></i> Edit
            </button>
            <button
              type="button"
              class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full py-1 px-2.5 text-xs bg-transparent cursor-pointer transition-colors"
              @click="confirmDeleteWork(work.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>

        <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.25rem] mb-1">{{ work.role }}</h3>
        <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-2">{{ work.company }} • {{ work.location }} ({{ work.type }})</p>
        <p class="text-[0.85rem] text-[#4b5563] dark:text-[#d1d5db] mb-4">{{ work.description }}</p>

        <!-- Highlights Bullet Points -->
        <ul v-if="work.highlights?.length" class="mb-4 text-[0.75rem] pl-4 text-[#4b5563] dark:text-[#d1d5db] list-disc">
          <li v-for="(hl, hIdx) in work.highlights" :key="hIdx" class="mb-1">{{ hl }}</li>
        </ul>

        <!-- Skills Tags -->
        <div class="flex flex-wrap gap-1.5 pt-3 border-t border-[#e5e7eb] dark:border-[#22222a]">
          <span
            v-for="(s, sIdx) in work.skills"
            :key="sIdx"
            class="text-[0.72rem] font-semibold px-2 py-0.5 rounded bg-[#f3f4f6] dark:bg-[#1f1f2a] text-[#374151] dark:text-[#d1d5db]"
          >
            {{ s }}
          </span>
        </div>
      </div>
    </div>

    <!-- Education List -->
    <div v-show="activeTab === 'education'" class="flex flex-col gap-4">
      <div
        v-if="!(portfolioData?.educations || []).length"
        class="bg-white dark:bg-[#121217] border border-dashed border-[#d1d5db] dark:border-[#2a2a36] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]"
      >
        <i class="bi bi-mortarboard text-4xl text-[#e76f2b] block mb-3"></i>
        <h3 class="font-[var(--ff-syne)] font-bold text-xl text-[#111827] dark:text-white mb-1">No Education Records Added Yet</h3>
        <p class="text-[0.85rem] mb-5">Add your degrees, academic programs, and certifications.</p>
        <button
          type="button"
          class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
          @click="openAddModal"
        >
          <i class="bi bi-plus-circle"></i>
          <span>Add First Education</span>
        </button>
      </div>
      <div
        v-for="edu in portfolioData?.educations || []"
        :key="edu.id"
        class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] transition-all duration-200 hover:border-[#e76f2b] hover:-translate-y-0.5 p-6 rounded-2xl"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="text-[#e76f2b] bg-[#e76f2b]/10 px-2.5 py-[3px] rounded-full text-[0.75rem] font-bold">{{ edu.period }}</span>

          <div class="flex items-center gap-2">
            <button
              type="button"
              class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
              @click="openEditEduModal(edu)"
            >
              <i class="bi bi-pencil mr-1"></i> Edit
            </button>
            <button
              type="button"
              class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full py-1 px-2.5 text-xs bg-transparent cursor-pointer transition-colors"
              @click="confirmDeleteEdu(edu.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>

        <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.25rem] mb-1">{{ edu.degree }}</h3>
        <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-2">{{ edu.institution }} • {{ edu.location }}</p>
        <p class="text-[0.85rem] text-[#4b5563] dark:text-[#d1d5db] mb-4">{{ edu.description }}</p>

        <div class="flex flex-wrap gap-1.5 pt-3 border-t border-[#e5e7eb] dark:border-[#22222a]">
          <span
            v-for="(s, sIdx) in edu.skills"
            :key="sIdx"
            class="text-[0.72rem] font-semibold px-2 py-0.5 rounded bg-[#f3f4f6] dark:bg-[#1f1f2a] text-[#374151] dark:text-[#d1d5db]"
          >
            {{ s }}
          </span>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="isModalOpen = false"
    >
      <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative max-h-[90vh] overflow-y-auto max-w-[650px]">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close"
          @click="isModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <h3 class="font-[var(--ff-syne)] font-extrabold text-xl mb-6">
          {{ isEditingWork ? (editingWork.id ? 'Edit Work Experience' : 'Add Work Experience') : (editingEdu.id ? 'Edit Education' : 'Add Education') }}
        </h3>

        <!-- Form for Work -->
        <form v-if="isEditingWork" @submit.prevent="handleSaveWork">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div class="col-span-1 md:col-span-7">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Role / Position *</label>
              <input
                v-model="editingWork.role"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-5">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Company / Agency *</label>
              <input
                v-model="editingWork.company"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Location</label>
              <input
                v-model="editingWork.location"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Berlin, Germany"
              />
            </div>

            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Period</label>
              <input
                v-model="editingWork.period"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="2022 - PRESENT"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="inline-flex items-center gap-2 cursor-pointer text-[0.85rem]" for="isCurrentCheck">
                <input
                  id="isCurrentCheck"
                  v-model="editingWork.isCurrent"
                  class="w-4 h-4 accent-[#e76f2b] cursor-pointer"
                  type="checkbox"
                />
                <span>Currently working here</span>
              </label>
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Role Overview</label>
              <textarea
                v-model="editingWork.description"
                rows="2"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
              ></textarea>
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Key Highlights (one per line)</label>
              <textarea
                v-model="workHighlightsInput"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
              ></textarea>
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Skills Used (comma separated)</label>
              <input
                v-model="workSkillsInput"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Figma, Nuxt 3, TypeScript"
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
              class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer disabled:opacity-60"
              :disabled="isSaving"
            >
              Save Experience
            </button>
          </div>
        </form>

        <!-- Form for Education -->
        <form v-else @submit.prevent="handleSaveEdu">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div class="col-span-1 md:col-span-7">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Degree / Certification Title *</label>
              <input
                v-model="editingEdu.degree"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-5">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Institution / Issuer *</label>
              <input
                v-model="editingEdu.institution"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Period</label>
              <input
                v-model="editingEdu.period"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="2014 - 2018"
                required
              />
            </div>

            <div class="col-span-1 md:col-span-6">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Location</label>
              <input
                v-model="editingEdu.location"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Berlin, Germany"
              />
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Curriculum / Program Description</label>
              <textarea
                v-model="editingEdu.description"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
              ></textarea>
            </div>

            <div class="col-span-1 md:col-span-12">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Key Competencies (comma separated)</label>
              <input
                v-model="eduSkillsInput"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="HCI, UI Architecture, Software Engineering"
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
              class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer disabled:opacity-60"
              :disabled="isSaving"
            >
              Save Education
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import type { WorkExperience, Education } from '~/model'

definePageMeta({
  layout: 'admin'
})

const {
  fetchPortfolioBundle,
  saveWorkExperience,
  deleteWorkExperience,
  saveEducation,
  deleteEducation,
} = usePortfolioApi()

const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const activeTab = ref<'work' | 'education'>('work')
const isModalOpen = ref(false)
const isEditingWork = ref(true)
const isSaving = ref(false)

const editingWork = ref<Partial<WorkExperience>>({})
const workHighlightsInput = ref('')
const workSkillsInput = ref('')

const editingEdu = ref<Partial<Education>>({})
const eduSkillsInput = ref('')

const openAddModal = () => {
  if (activeTab.value === 'work') {
    isEditingWork.value = true
    editingWork.value = {
      role: '',
      company: '',
      location: '',
      period: '',
      type: 'Full-time',
      isCurrent: false,
      description: '',
      highlights: [],
      skills: [],
    }
    workHighlightsInput.value = ''
    workSkillsInput.value = ''
  } else {
    isEditingWork.value = false
    editingEdu.value = {
      degree: '',
      institution: '',
      location: '',
      period: '',
      description: '',
      skills: [],
    }
    eduSkillsInput.value = ''
  }
  isModalOpen.value = true
}

const openEditWorkModal = (w: WorkExperience) => {
  isEditingWork.value = true
  editingWork.value = JSON.parse(JSON.stringify(w))
  workHighlightsInput.value = (w.highlights || []).join('\n')
  workSkillsInput.value = (w.skills || []).join(', ')
  isModalOpen.value = true
}

const openEditEduModal = (e: Education) => {
  isEditingWork.value = false
  editingEdu.value = JSON.parse(JSON.stringify(e))
  eduSkillsInput.value = (e.skills || []).join(', ')
  isModalOpen.value = true
}

const handleSaveWork = async () => {
  isSaving.value = true
  try {
    editingWork.value.highlights = workHighlightsInput.value.split('\n').map(s => s.trim()).filter(Boolean)
    editingWork.value.skills = workSkillsInput.value.split(',').map(s => s.trim()).filter(Boolean)

    await saveWorkExperience(editingWork.value)
    isModalOpen.value = false
    await refresh()
  } catch {
    if (portfolioData.value) {
      if (editingWork.value.id) {
        const idx = portfolioData.value.workExperiences.findIndex(w => w.id === editingWork.value.id)
        if (idx !== -1) portfolioData.value.workExperiences[idx] = editingWork.value as WorkExperience
      } else {
        portfolioData.value.workExperiences.unshift({ ...editingWork.value, id: Date.now() } as WorkExperience)
      }
    }
    isModalOpen.value = false
  } finally {
    isSaving.value = false
  }
}

const handleSaveEdu = async () => {
  isSaving.value = true
  try {
    editingEdu.value.skills = eduSkillsInput.value.split(',').map(s => s.trim()).filter(Boolean)
    await saveEducation(editingEdu.value)
    isModalOpen.value = false
    await refresh()
  } catch {
    if (portfolioData.value) {
      if (editingEdu.value.id) {
        const idx = portfolioData.value.educations.findIndex(e => e.id === editingEdu.value.id)
        if (idx !== -1) portfolioData.value.educations[idx] = editingEdu.value as Education
      } else {
        portfolioData.value.educations.unshift({ ...editingEdu.value, id: Date.now() } as Education)
      }
    }
    isModalOpen.value = false
  } finally {
    isSaving.value = false
  }
}

const confirmDeleteWork = async (id: number) => {
  if (confirm('Delete this work experience?')) {
    try {
      await deleteWorkExperience(id)
      await refresh()
    } catch {
      if (portfolioData.value) {
        portfolioData.value.workExperiences = portfolioData.value.workExperiences.filter(w => w.id !== id)
      }
    }
  }
}

const confirmDeleteEdu = async (id: number) => {
  if (confirm('Delete this education entry?')) {
    try {
      await deleteEducation(id)
      await refresh()
    } catch {
      if (portfolioData.value) {
        portfolioData.value.educations = portfolioData.value.educations.filter(e => e.id !== id)
      }
    }
  }
}
</script>

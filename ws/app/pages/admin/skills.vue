<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Skills &amp; Technologies</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Manage your core skills, proficiency levels, and logo badges displayed in the skills carousel.</p>
      </div>

      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openAddSkillModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add New Skill</span>
      </button>
    </div>

    <!-- Empty State / Skills Grid -->
    <div
      v-if="skillsList.length === 0"
      class="bg-white dark:bg-[#121217] border border-dashed border-[#d1d5db] dark:border-[#2a2a36] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]"
    >
      <i class="bi bi-cpu text-4xl text-[#e76f2b] block mb-3"></i>
      <h3 class="font-[var(--ff-syne)] font-bold text-xl text-[#111827] dark:text-white mb-1">No Skills Added Yet</h3>
      <p class="text-[0.85rem] mb-5">Add your technical skills, tools, and proficiency levels to display them on your portfolio.</p>
      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openAddSkillModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add First Skill</span>
      </button>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
      <div
        v-for="skill in skillsList"
        :key="skill.name + skill.id"
      >
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] transition-all duration-200 hover:border-[#e76f2b] hover:-translate-y-0.5 p-6 rounded-2xl text-center flex flex-col justify-between h-full">
          <div>
            <div class="w-16 h-16 rounded-full bg-[#f3f4f6] dark:bg-[#1c1c24] flex items-center justify-center p-3 mx-auto mb-4">
              <img v-if="skill.img" :src="skill.img" :alt="skill.name" class="max-w-full max-h-full object-contain" />
              <i v-else class="bi bi-code-slash text-xl text-[#9ca3af]"></i>
            </div>

            <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.15rem] mb-1">{{ skill.name }}</h3>
            <span class="text-[0.72rem] font-bold px-2 py-0.5 rounded-xl bg-[#e5e7eb] dark:bg-[#242430] text-[#4b5563] dark:text-[#9ca3af] mb-2 inline-block">
              {{ skill.category || 'General' }}
            </span>
            <div class="text-2xl font-[var(--ff-syne)] text-[#e76f2b] font-bold mb-4">{{ skill.percent }}</div>

            <!-- Visual Progress Bar -->
            <div class="w-full bg-[#e5e7eb] dark:bg-[#242430] rounded-full overflow-hidden mb-4 h-[6px]">
              <div
                class="bg-[#f59e0b] h-full rounded-full transition-all duration-300"
                role="progressbar"
                :style="{ width: skill.percent }"
              ></div>
            </div>
          </div>

          <div class="flex items-center justify-center gap-2 pt-3 border-t border-[#e5e7eb] dark:border-[#22222a]">
            <button
              type="button"
              class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
              @click="openEditSkillModal(skill)"
            >
              <i class="bi bi-pencil mr-1"></i> Edit
            </button>
            <button
              type="button"
              class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full py-1 px-2.5 text-xs bg-transparent cursor-pointer transition-colors"
              title="Delete Skill"
              @click="confirmDeleteSkill(skill.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Skill Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      @click.self="isModalOpen = false"
    >
      <div class="bg-white dark:bg-[#141419] border border-[#e5e7eb] dark:border-[#262630] dark:text-[#f1f1f5] p-6 md:p-10 rounded-2xl shadow-xl w-full relative max-w-[520px]">
        <button
          type="button"
          class="bg-transparent border-0 text-xl text-[#9ca3af] hover:text-[#111827] dark:hover:text-white cursor-pointer absolute top-4 right-4"
          aria-label="Close"
          @click="isModalOpen = false"
        >
          <i class="bi bi-x-lg"></i>
        </button>

        <h3 class="font-[var(--ff-syne)] font-extrabold text-xl mb-6">
          {{ editingSkill.id ? 'Edit Skill' : 'Add New Skill' }}
        </h3>

        <form @submit.prevent="handleSaveSkill">
          <div class="flex flex-col gap-4">
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Skill / Tool Name *</label>
              <input
                v-model="editingSkill.name"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. FIGMA"
                required
              />
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Proficiency Percentage *</label>
              <input
                v-model="editingSkill.percent"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. 90%"
                required
              />
            </div>

            <div>
              <AdminImageUploadField
                v-model="editingSkill.img"
                label="Icon Image"
                folder="skills"
                placeholder="/images/skills/figma.png"
                preview-shape="square"
                required
              />
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Category</label>
              <input
                v-model="editingSkill.category"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Design, Frontend, Creative..."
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
              <span>{{ isSaving ? 'Saving...' : 'Save Skill' }}</span>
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
import type { Skill } from '~/model'

definePageMeta({
  layout: 'admin'
})

const { fetchPortfolioBundle, saveSkill, deleteSkill } = usePortfolioApi()
const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const isModalOpen = ref(false)
const isSaving = ref(false)

const editingSkill = ref<Partial<Skill>>({
  name: '',
  percent: '',
  img: '',
  category: '',
})

const skillsList = computed(() => {
  const skills = portfolioData.value?.skills || []
  const seen = new Set()
  return skills.filter(item => {
    if (seen.has(item.name)) return false
    seen.add(item.name)
    return true
  })
})

const openAddSkillModal = () => {
  editingSkill.value = {
    name: '',
    percent: '',
    img: '',
    category: '',
  }
  isModalOpen.value = true
}

const openEditSkillModal = (skill: Skill) => {
  editingSkill.value = JSON.parse(JSON.stringify(skill))
  isModalOpen.value = true
}

const handleSaveSkill = async () => {
  isSaving.value = true
  try {
    await saveSkill(editingSkill.value)
    isModalOpen.value = false
    await refresh()
  } catch {
    if (portfolioData.value) {
      if (editingSkill.value.id) {
        const idx = portfolioData.value.skills.findIndex(s => s.id === editingSkill.value.id)
        if (idx !== -1) portfolioData.value.skills[idx] = editingSkill.value as Skill
      } else {
        portfolioData.value.skills.push({ ...editingSkill.value, id: Date.now() } as Skill)
      }
    }
    isModalOpen.value = false
  } finally {
    isSaving.value = false
  }
}

const confirmDeleteSkill = async (id?: string | number) => {
  if (!id) return
  if (confirm('Are you sure you want to delete this skill?')) {
    try {
      await deleteSkill(Number(id))
      await refresh()
    } catch {
      if (portfolioData.value) {
        portfolioData.value.skills = portfolioData.value.skills.filter(s => s.id !== id)
      }
    }
  }
}
</script>

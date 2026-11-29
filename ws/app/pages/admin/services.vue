<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Special Services</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Manage the tailored service offerings and iconography shown on your homepage.</p>
      </div>

      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openAddServiceModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add New Service</span>
      </button>
    </div>

    <!-- Empty State / Services Grid -->
    <div
      v-if="servicesList.length === 0"
      class="bg-white dark:bg-[#121217] border border-dashed border-[#d1d5db] dark:border-[#2a2a36] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]"
    >
      <i class="bi bi-layers text-4xl text-[#e76f2b] block mb-3"></i>
      <h3 class="font-[var(--ff-syne)] font-bold text-xl text-[#111827] dark:text-white mb-1">No Services Added Yet</h3>
      <p class="text-[0.85rem] mb-5">Create services to highlight the capabilities you offer to clients.</p>
      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 cursor-pointer hover:opacity-95"
        @click="openAddServiceModal"
      >
        <i class="bi bi-plus-circle"></i>
        <span>Add First Service</span>
      </button>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="service in servicesList"
        :key="service.id"
      >
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] transition-all duration-200 hover:border-[#e76f2b] hover:-translate-y-0.5 p-6 rounded-2xl h-full flex flex-col justify-between">
          <div>
            <div class="bg-[#e76f2b]/12 text-[#e76f2b] mb-4 inline-flex p-3 rounded-xl">
              <i v-if="service.iconType === 'yinyang'" class="bi bi-yin-yang text-2xl"></i>
              <i v-else-if="service.iconType === 'layout'" class="bi bi-grid-1x2 text-2xl"></i>
              <i v-else-if="service.iconType === 'layers'" class="bi bi-stack text-2xl"></i>
              <i v-else class="bi bi-lightning-charge text-2xl"></i>
            </div>

            <h3 class="font-[var(--ff-syne)] font-extrabold text-[1.25rem] mb-2">{{ service.title }}</h3>
            <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-0">{{ service.description }}</p>
          </div>

          <div class="flex items-center justify-end gap-2 pt-4 border-t border-[#e5e7eb] dark:border-[#22222a] mt-6">
            <button
              type="button"
              class="border border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
              @click="openEditServiceModal(service)"
            >
              <i class="bi bi-pencil mr-1"></i> Edit
            </button>
            <button
              type="button"
              class="border border-red-500 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-full py-1 px-2.5 text-xs bg-transparent cursor-pointer transition-colors"
              @click="confirmDeleteService(service.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Service Modal -->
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
          {{ editingService.id ? 'Edit Service' : 'Add New Service' }}
        </h3>

        <form @submit.prevent="handleSaveService">
          <div class="flex flex-col gap-4">
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Service Title *</label>
              <input
                v-model="editingService.title"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="e.g. Website Design"
                required
              />
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Icon Style</label>
              <select
                v-model="editingService.iconType"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
              >
                <option value="layout">Layout / Bounding Box</option>
                <option value="yinyang">Yin-Yang / Brand Harmony</option>
                <option value="layers">Layers / Application Stack</option>
                <option value="custom">Custom / Lightning</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Description</label>
              <textarea
                v-model="editingService.description"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                required
              ></textarea>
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
              <span>{{ isSaving ? 'Saving...' : 'Save Service' }}</span>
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
import type { Service } from '~/model'

definePageMeta({
  layout: 'admin'
})

const { fetchPortfolioBundle, saveService, deleteService } = usePortfolioApi()
const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const isModalOpen = ref(false)
const isSaving = ref(false)

const editingService = ref<Partial<Service>>({
  title: '',
  description: '',
  iconType: 'layout',
})

const servicesList = computed(() => {
  return portfolioData.value?.services || []
})

const openAddServiceModal = () => {
  editingService.value = {
    title: '',
    description: '',
    iconType: 'layout',
  }
  isModalOpen.value = true
}

const openEditServiceModal = (s: Service) => {
  editingService.value = JSON.parse(JSON.stringify(s))
  isModalOpen.value = true
}

const handleSaveService = async () => {
  isSaving.value = true
  try {
    await saveService(editingService.value)
    isModalOpen.value = false
    await refresh()
  } catch {
    if (portfolioData.value) {
      if (editingService.value.id) {
        const idx = portfolioData.value.services.findIndex(s => s.id === editingService.value.id)
        if (idx !== -1) portfolioData.value.services[idx] = editingService.value as Service
      } else {
        portfolioData.value.services.push({ ...editingService.value, id: Date.now() } as Service)
      }
    }
    isModalOpen.value = false
  } finally {
    isSaving.value = false
  }
}

const confirmDeleteService = async (id: number) => {
  if (confirm('Delete this service?')) {
    try {
      await deleteService(id)
      await refresh()
    } catch {
      if (portfolioData.value) {
        portfolioData.value.services = portfolioData.value.services.filter(s => s.id !== id)
      }
    }
  }
}
</script>

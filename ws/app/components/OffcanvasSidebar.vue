<template>
  <div>
    <!-- Overlay backdrop -->
    <div
      v-if="isOpen"
      class="fixed inset-0 z-99998 bg-black/50 transition-opacity"
      @click="$emit('close')"
    ></div>

    <!-- Slide-out Sidebar -->
    <div
      :class="[
        'w-[319px] h-full fixed z-99999 bg-[#f3f3f3] dark:bg-[#272727] top-0 transition-all duration-400 overflow-y-auto',
        isOpen ? 'right-0' : '-right-[320px]'
      ]"
    >
      <div
        class="w-10 h-10 bg-[#0f0e0e] dark:bg-white/10 p-[5px] rounded-[6px] mt-[10px] mr-[10px] mb-[10px] ml-auto flex justify-center items-center cursor-pointer"
        @click="$emit('close')"
      >
        <i class="bi bi-x-lg text-white text-[22px]"></i>
      </div>
      <div class="grid px-5 py-10">
        <NuxtLink to="/" class="inline-flex items-center mb-5" @click="$emit('close')">
          <img
            src="/images/logo-white.png"
            alt="Leang Honghav"
            class="h-[28px] w-auto max-w-[220px] object-contain block transition-transform duration-200 hover:scale-[1.02]"
          />
        </NuxtLink>
        <p class="text-[14px] mb-10 text-[#0f0e0e] dark:text-white leading-[162%]">
          Manage your portfolio content, projects, SEO metadata, and client inquiries from the Admin Command Center.
        </p>

        <!-- Admin Dashboard Shortcut -->
        <div class="mt-6 pt-4 border-t border-black/10 dark:border-white/10">
          <NuxtLink
            to="/admin"
            class="w-full rounded-full py-2 px-4 text-sm font-bold border border-[#f59e0b] text-[#f59e0b] hover:bg-[#f59e0b] hover:text-black flex items-center justify-center gap-2 transition-colors duration-200"
            @click="$emit('close')"
          >
            <i class="bi bi-shield-lock-fill"></i>
            <span>Admin CMS Dashboard</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  isOpen: boolean
}>()

defineEmits(['close'])
</script>

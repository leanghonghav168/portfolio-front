<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Client Inquiries &amp; Messages</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Review and respond to client outreach, project requests, and messages submitted from the contact section.</p>
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink
          to="/admin/contact"
          class="border border-[#e76f2b] text-[#e76f2b] hover:bg-[#e76f2b] hover:text-white rounded-full px-3.5 py-1.5 text-[0.85rem] font-semibold no-underline transition-colors inline-flex items-center gap-1.5"
        >
          <i class="bi bi-telephone-fill"></i>
          <span>Manage Contact Info</span>
        </NuxtLink>
        <button
          type="button"
          class="border border-[#d1d5db] dark:border-[#374151] text-[#4b5563] dark:text-[#d1d5db] hover:bg-[#f3f4f6] dark:hover:bg-[#1f2937] rounded-full px-3.5 py-1.5 text-[0.85rem] font-semibold bg-transparent cursor-pointer transition-colors"
          @click="loadMessages"
        >
          <i class="bi bi-arrow-repeat mr-1"></i> Refresh
        </button>
      </div>
    </div>

    <!-- Filter Pills -->
    <div class="flex flex-wrap items-center gap-2 mb-6">
      <button
        type="button"
        :class="[
          'rounded-full px-3.5 py-1.5 text-[0.85rem] font-bold border cursor-pointer transition-all duration-200',
          filterStatus === 'all'
            ? 'bg-[#e76f2b] border-[#e76f2b] text-white'
            : 'bg-[#f3f4f6] dark:bg-[#17171d] border-[#e5e7eb] dark:border-[#262632] text-[#4b5563] dark:text-[#9ca3af]'
        ]"
        @click="filterStatus = 'all'"
      >
        All Messages ({{ messages.length }})
      </button>
      <button
        type="button"
        :class="[
          'rounded-full px-3.5 py-1.5 text-[0.85rem] font-bold border cursor-pointer transition-all duration-200',
          filterStatus === 'unread'
            ? 'bg-[#e76f2b] border-[#e76f2b] text-white'
            : 'bg-[#f3f4f6] dark:bg-[#17171d] border-[#e5e7eb] dark:border-[#262632] text-[#4b5563] dark:text-[#9ca3af]'
        ]"
        @click="filterStatus = 'unread'"
      >
        Unread ({{ unreadCount }})
      </button>
      <button
        type="button"
        :class="[
          'rounded-full px-3.5 py-1.5 text-[0.85rem] font-bold border cursor-pointer transition-all duration-200',
          filterStatus === 'read'
            ? 'bg-[#e76f2b] border-[#e76f2b] text-white'
            : 'bg-[#f3f4f6] dark:bg-[#17171d] border-[#e5e7eb] dark:border-[#262632] text-[#4b5563] dark:text-[#9ca3af]'
        ]"
        @click="filterStatus = 'read'"
      >
        Read ({{ messages.length - unreadCount }})
      </button>
    </div>

    <!-- Empty State -->
    <div v-if="filteredMessages.length === 0" class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-12 rounded-2xl text-center text-[#6b7280] dark:text-[#9ca3af]">
      <i class="bi bi-inbox-fill text-4xl block mb-4 text-[#9ca3af]"></i>
      <h3 class="text-xl font-bold mb-1">No Messages Found</h3>
      <p class="mb-0 text-[0.85rem]">There are no client inquiries matching the selected filter.</p>
    </div>

    <!-- Messages List -->
    <div v-else class="flex flex-col gap-4">
      <div
        v-for="msg in filteredMessages"
        :key="msg.id"
        :class="[
          'border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl transition-all',
          !msg.isRead
            ? 'border-l-4 border-l-[#e76f2b] bg-[#e76f2b]/3 dark:bg-[#e76f2b]/6'
            : 'bg-white dark:bg-[#121217]'
        ]"
      >
        <div class="flex flex-wrap items-center justify-between gap-4 mb-2">
          <div class="flex items-center gap-3">
            <span
              :class="[
                'w-[9px] h-[9px] rounded-full',
                !msg.isRead ? 'bg-[#e76f2b] shadow-[0_0_6px_#e76f2b]' : 'bg-[#9ca3af]'
              ]"
            ></span>
            <div>
              <h3 class="mb-0 text-base font-bold">{{ msg.name }}</h3>
              <a :href="`mailto:${msg.email}`" class="text-[0.75rem] no-underline text-[#6b7280] dark:text-[#9ca3af] hover:text-[#e76f2b]">
                {{ msg.email }}
              </a>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem]">{{ formatTime(msg.createdAt) }}</span>
            <button
              type="button"
              class="w-8 h-8 rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] bg-transparent inline-flex items-center justify-center cursor-pointer text-[#6b7280] dark:text-[#9ca3af] hover:bg-[#f3f4f6] dark:hover:bg-[#1c1c24] transition-colors"
              :title="msg.isRead ? 'Mark as Unread' : 'Mark as Read'"
              @click="toggleReadState(msg)"
            >
              <i :class="['bi', msg.isRead ? 'bi-envelope' : 'bi-envelope-open']"></i>
            </button>
            <button
              type="button"
              class="w-8 h-8 rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] bg-transparent inline-flex items-center justify-center cursor-pointer text-[#ef4444] hover:bg-[#f3f4f6] dark:hover:bg-[#1c1c24] transition-colors"
              title="Delete Message"
              @click="confirmDeleteMessage(msg.id)"
            >
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>

        <h4 class="text-[0.85rem] font-bold mb-1">{{ msg.subject || 'Direct Contact Form Submission' }}</h4>
        <p class="text-[0.85rem] text-[#4b5563] dark:text-[#d1d5db] mb-4">{{ msg.message }}</p>

        <div class="flex items-center justify-between pt-3 border-t border-[#e5e7eb] dark:border-[#22222a]">
          <span v-if="msg.phone" class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem]">
            <i class="bi bi-telephone mr-1"></i> {{ msg.phone }}
          </span>
          <span v-else class="text-[#6b7280] dark:text-[#9ca3af] text-[0.75rem]">Online submission</span>

          <a
            :href="`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}`"
            class="text-[#e76f2b] hover:underline no-underline text-[0.75rem] font-bold inline-flex items-center gap-1.5"
          >
            <i class="bi bi-reply-fill"></i>
            <span>Reply via Email</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePortfolioApi, type ContactMessageItem } from '~/composables/usePortfolioApi'

definePageMeta({
  layout: 'admin'
})

const { fetchMessages, markMessageAsRead, deleteMessage } = usePortfolioApi()

const messages = ref<ContactMessageItem[]>([])
const filterStatus = ref<'all' | 'unread' | 'read'>('all')

const unreadCount = computed(() => {
  return messages.value.filter(m => !m.isRead).length
})

const filteredMessages = computed(() => {
  if (filterStatus.value === 'unread') {
    return messages.value.filter(m => !m.isRead)
  }
  if (filterStatus.value === 'read') {
    return messages.value.filter(m => m.isRead)
  }
  return messages.value
})

const loadMessages = async () => {
  messages.value = await fetchMessages()
}

onMounted(() => {
  loadMessages()
})

const toggleReadState = async (msg: ContactMessageItem) => {
  const newState = !msg.isRead
  msg.isRead = newState
  await markMessageAsRead(msg.id, newState)
}

const confirmDeleteMessage = async (id: number) => {
  if (confirm('Delete this inquiry?')) {
    await deleteMessage(id)
    messages.value = messages.value.filter(m => m.id !== id)
  }
}

const formatTime = (isoString?: string) => {
  if (!isoString) return ''
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

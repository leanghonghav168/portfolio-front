<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Contact Us &amp; Channels</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">
          Manage your public email, phone numbers, office address, section heading, and social links displayed in the Contact section.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="bg-white dark:bg-[#1f2937] text-[#111827] dark:text-[#f9fafb] font-bold text-[0.875rem] px-[18px] py-[9px] rounded-[10px] inline-flex items-center gap-2 border border-[#e5e7eb] dark:border-[#374151] cursor-pointer transition-all duration-200 hover:border-[#e76f2b] disabled:opacity-60"
          :disabled="isLoading || isSaving"
          @click="loadContactData"
        >
          <i :class="['bi bi-arrow-clockwise inline-block', { 'animate-spin': isLoading }]"></i>
          <span>Sync</span>
        </button>

        <button
          type="button"
          class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer hover:opacity-95 disabled:opacity-60 transition-opacity"
          :disabled="isSaving"
          @click="handleSaveContact"
        >
          <i v-if="isSaving" class="bi bi-arrow-repeat animate-spin"></i>
          <i v-else class="bi bi-check2-circle"></i>
          <span>{{ isSaving ? 'Saving Contact...' : 'Save Contact Info' }}</span>
        </button>
      </div>
    </div>

    <!-- Feedback Banners -->
    <div
      v-if="saveSuccess"
      class="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2 rounded-xl px-4 py-3 mb-6"
    >
      <i class="bi bi-check-circle-fill text-xl"></i>
      <span>Contact Us information updated successfully!</span>
    </div>

    <div
      v-if="saveError"
      class="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 flex items-center gap-2 rounded-xl px-4 py-3 mb-6"
    >
      <i class="bi bi-exclamation-triangle-fill text-xl"></i>
      <span>{{ saveError }}</span>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <!-- Left Column: Form Controls -->
      <div class="col-span-1 xl:col-span-8 flex flex-col gap-6">
        <!-- Direct Contact Information Card -->
        <form
          class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 md:p-8 rounded-2xl"
          @submit.prevent="handleSaveContact"
        >
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-[#e5e7eb] dark:border-[#22222a]">
            <div>
              <h2 class="font-[var(--ff-syne)] font-bold text-[1.15rem] mb-0.5">Public Contact Details</h2>
              <p class="text-[0.8rem] text-[#6b7280] dark:text-[#9ca3af] mb-0">
                Leave fields empty if you only want the Contact Us inquiry form displayed.
              </p>
            </div>
            <button
              v-if="hasAnyValue"
              type="button"
              class="border border-[#d1d5db] dark:border-[#374151] text-[#6b7280] dark:text-[#9ca3af] hover:text-[#ef4444] hover:border-[#ef4444] rounded-full px-3 py-1 text-xs font-semibold bg-transparent cursor-pointer transition-colors"
              @click="clearAllFields"
            >
              Clear All
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Category Tag -->
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5" for="contactCategoryTag">
                Section Label
              </label>
              <input
                id="contactCategoryTag"
                v-model="formContact.categoryTag"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Contact"
              />
            </div>

            <!-- Section Title -->
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5" for="contactTitle">
                Section Heading
              </label>
              <input
                id="contactTitle"
                v-model="formContact.title"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Let's connect"
              />
            </div>

            <!-- Public Email -->
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5" for="contactEmail">
                Email Address
              </label>
              <input
                id="contactEmail"
                v-model="formContact.email"
                type="email"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="hello@yourdomain.com"
              />
            </div>

            <!-- Phone Numbers -->
            <div>
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5" for="contactPhone">
                Phone Number(s)
              </label>
              <input
                id="contactPhone"
                v-model="formContact.phoneNumbers"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="+855 12 345 678"
              />
            </div>

            <!-- Office Address -->
            <div class="md:col-span-2">
              <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5" for="contactAddress">
                Office Address (Plain Text)
              </label>
              <input
                id="contactAddress"
                v-model="formContact.officeAddress"
                type="text"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Phnom Penh, Cambodia"
              />
            </div>

            <!-- Formatted Address (supports line breaks) -->
            <div class="md:col-span-2">
              <div class="flex items-center justify-between mb-1.5">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-0" for="contactFormattedAddress">
                  Formatted Display Address (Optional HTML / Line Breaks)
                </label>
                <button
                  v-if="formContact.officeAddress"
                  type="button"
                  class="text-[0.75rem] font-semibold text-[#e76f2b] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                  @click="copyPlainAddressToFormatted"
                >
                  Copy from Office Address
                </button>
              </div>
              <textarea
                id="contactFormattedAddress"
                v-model="formContact.formattedAddress"
                rows="3"
                class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-400 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                placeholder="Street address&#10;City, Country (new lines automatically display on multiple lines)"
              ></textarea>
            </div>
          </div>
        </form>

        <!-- Follow Me Social Channels Card -->
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 md:p-8 rounded-2xl">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 class="font-[var(--ff-syne)] font-bold text-[1.15rem] mb-0.5">Social &amp; Follow Me Links</h2>
              <p class="text-[0.8rem] text-[#6b7280] dark:text-[#9ca3af] mb-0">
                Quick links rendered below the Contact Us form.
              </p>
            </div>

            <button
              type="button"
              class="border border-[#e76f2b] text-[#e76f2b] hover:bg-[#e76f2b] hover:text-white rounded-full px-3.5 py-1.5 text-xs font-bold bg-transparent cursor-pointer transition-colors inline-flex items-center gap-1"
              @click="addSocialLink()"
            >
              <i class="bi bi-plus-lg"></i>
              <span>Add Social Link</span>
            </button>
          </div>

          <!-- Quick Platform Presets -->
          <div class="flex flex-wrap items-center gap-2 mb-5">
            <span class="text-[0.75rem] font-bold uppercase text-[#6b7280] dark:text-[#9ca3af]">Quick Add:</span>
            <button
              v-for="preset in socialPresets"
              :key="preset.name"
              type="button"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border border-[#e5e7eb] dark:border-[#2a2a36] bg-[#f9fafb] dark:bg-[#17171d] text-[#374151] dark:text-[#d1d5db] hover:border-[#e76f2b] hover:text-[#e76f2b] cursor-pointer transition-colors"
              @click="addSocialLink(preset)"
            >
              <i :class="preset.icon"></i>
              <span>{{ preset.name }}</span>
            </button>
          </div>

          <!-- Empty Social Links State -->
          <div
            v-if="formContact.socialLinks.length === 0"
            class="border border-dashed border-[#d1d5db] dark:border-[#2a2a36] bg-[#f9fafb] dark:bg-[#17171d] rounded-xl p-8 text-center text-[#6b7280] dark:text-[#9ca3af]"
          >
            <i class="bi bi-share text-3xl text-[#e76f2b] block mb-2"></i>
            <p class="font-bold text-sm text-[#111827] dark:text-white mb-1">No Social Links Added</p>
            <p class="text-xs mb-0">Add links manually or use Quick Add above to display your social profiles.</p>
          </div>

          <!-- Social Link Rows -->
          <div v-else class="flex flex-col gap-3">
            <div
              v-for="(link, idx) in formContact.socialLinks"
              :key="idx"
              class="p-3.5 rounded-xl border border-[#e5e7eb] dark:border-[#262630] grid grid-cols-1 sm:grid-cols-12 items-center gap-3 bg-[#f9fafb] dark:bg-[#17171d]"
            >
              <div class="sm:col-span-3">
                <label class="block text-[0.7rem] font-bold text-[#6b7280] mb-1">Platform</label>
                <input
                  v-model="link.name"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                  placeholder="GitHub"
                />
              </div>

              <div class="sm:col-span-5">
                <label class="block text-[0.7rem] font-bold text-[#6b7280] mb-1">URL</label>
                <input
                  v-model="link.url"
                  type="url"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                  placeholder="https://..."
                />
              </div>

              <div class="sm:col-span-3">
                <label class="block text-[0.7rem] font-bold text-[#6b7280] mb-1">Icon Class</label>
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-md bg-white border border-[#d1d5db] flex items-center justify-center text-[#111827] shrink-0">
                    <i :class="link.icon || 'bi bi-link-45deg'"></i>
                  </span>
                  <input
                    v-model="link.icon"
                    type="text"
                    class="w-full min-w-0 rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="fa-brands fa-github"
                  />
                </div>
              </div>

              <div class="sm:col-span-1 flex justify-end sm:pt-4">
                <button
                  type="button"
                  class="w-8 h-8 rounded-full border border-red-400 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center bg-transparent cursor-pointer transition-colors"
                  title="Remove social link"
                  @click="removeSocialLink(idx)"
                >
                  <i class="bi bi-x-lg text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Live Preview & Quick Inbox Card -->
      <div class="col-span-1 xl:col-span-4 flex flex-col gap-6">
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl sticky top-[100px]">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-[var(--ff-syne)] font-bold text-base mb-0">Live Contact Preview</h3>
            <span class="text-[0.7rem] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#e76f2b]/12 text-[#e76f2b]">
              Public View
            </span>
          </div>

          <div class="bg-[#f9fafb] dark:bg-[#17171d] border border-[#e5e7eb] dark:border-[#252530] p-5 rounded-2xl">
            <span class="font-[var(--ff-manrope)] text-xs font-bold text-[#e76f2b] inline-block mb-1">
              {{ formContact.categoryTag || 'Contact' }}
            </span>
            <h4 class="font-[var(--ff-syne)] text-2xl font-extrabold text-[#0f0e0e] dark:text-white mb-5">
              {{ formContact.title || "Let’s connect" }}
            </h4>

            <div v-if="hasContactDetails" class="flex flex-col gap-4">
              <div v-if="formContact.email" class="flex items-start gap-3 pb-3 border-b border-[#e5e7eb] dark:border-white/8">
                <i class="bi bi-envelope text-lg text-[#0f0e0e] dark:text-white mt-0.5"></i>
                <div class="min-w-0">
                  <span class="text-[11px] text-[#6b7280] dark:text-[#9ca3af] block">Email us</span>
                  <span class="font-[var(--ff-syne)] text-sm font-bold text-[#0f0e0e] dark:text-white break-all">
                    {{ formContact.email }}
                  </span>
                </div>
              </div>

              <div v-if="formContact.phoneNumbers" class="flex items-start gap-3 pb-3 border-b border-[#e5e7eb] dark:border-white/8">
                <i class="bi bi-telephone text-lg text-[#0f0e0e] dark:text-white mt-0.5"></i>
                <div class="min-w-0">
                  <span class="text-[11px] text-[#6b7280] dark:text-[#9ca3af] block">Call us</span>
                  <span class="font-[var(--ff-syne)] text-sm font-bold text-[#0f0e0e] dark:text-white">
                    {{ formContact.phoneNumbers }}
                  </span>
                </div>
              </div>

              <div v-if="previewAddressHtml" class="flex items-start gap-3">
                <i class="bi bi-geo-alt text-lg text-[#0f0e0e] dark:text-white mt-0.5"></i>
                <div class="min-w-0">
                  <span class="text-[11px] text-[#6b7280] dark:text-[#9ca3af] block">Office address</span>
                  <span
                    class="font-[var(--ff-syne)] text-sm font-bold text-[#0f0e0e] dark:text-white block"
                    v-html="previewAddressHtml"
                  ></span>
                </div>
              </div>
            </div>

            <div
              v-else
              class="border border-dashed border-[#d1d5db] dark:border-white/15 rounded-xl p-4 text-center text-xs text-[#6b7280] dark:text-[#9ca3af]"
            >
              No Contact Info Configured
            </div>

            <div
              v-if="formContact.socialLinks.length"
              class="flex flex-wrap items-center justify-between gap-3 pt-4 mt-5 border-t border-[#e5e7eb] dark:border-white/8"
            >
              <span class="font-[var(--ff-syne)] text-xs font-bold text-[#0f0e0e] dark:text-white">Follow me</span>
              <div class="flex items-center gap-3">
                <span
                  v-for="(social, sIdx) in formContact.socialLinks"
                  :key="sIdx"
                  class="text-sm text-[#0f0e0e] dark:text-white"
                  :title="social.name"
                >
                  <i :class="social.icon || 'bi bi-link-45deg'"></i>
                </span>
              </div>
            </div>
          </div>

          <!-- Quick Shortcut to Visitor Inquiries -->
          <div class="mt-4 pt-4 border-t border-[#e5e7eb] dark:border-[#22222a] flex items-center justify-between">
            <div class="text-xs text-[#6b7280] dark:text-[#9ca3af]">
              <strong class="text-[#111827] dark:text-white block">Visitor Messages</strong>
              <span>{{ unreadMessagesCount }} unread of {{ totalMessagesCount }} total</span>
            </div>
            <NuxtLink
              to="/admin/messages"
              class="border border-[#e76f2b] text-[#e76f2b] hover:bg-[#e76f2b] hover:text-white rounded-full px-3.5 py-1.5 text-xs font-bold no-underline transition-colors"
            >
              Open Inbox
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'
import type { ContactInfo, SocialLink } from '~/model'

interface SocialPreset {
  name: string
  icon: string
  ariaLabel: string
}

const socialPresets: SocialPreset[] = [
  { name: 'GitHub', icon: 'fa-brands fa-github', ariaLabel: 'GitHub Profile' },
  { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', ariaLabel: 'LinkedIn Profile' },
  { name: 'Telegram', icon: 'bi bi-telegram', ariaLabel: 'Telegram Contact' },
  { name: 'Facebook', icon: 'fa-brands fa-facebook-f', ariaLabel: 'Facebook Profile' },
  { name: 'Dribbble', icon: 'fa-brands fa-dribbble', ariaLabel: 'Dribbble Profile' },
  { name: 'Website', icon: 'bi bi-globe', ariaLabel: 'Website Link' },
]

const createEmptyContactForm = (): ContactInfo => ({
  categoryTag: 'Contact',
  title: '',
  email: '',
  phoneNumbers: '',
  officeAddress: '',
  formattedAddress: '',
  socialLinks: [],
})

const formatNewlinesForHtml = (value: string): string => {
  return value.includes('<') ? value : value.replace(/\r?\n/g, '<br />')
}

const { fetchContactInfo, updateContact, fetchMessages } = usePortfolioApi()

const isLoading = ref(false)
const isSaving = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')
const totalMessagesCount = ref(0)
const unreadMessagesCount = ref(0)

const formContact = ref<ContactInfo>(createEmptyContactForm())

const applyLoadedContact = (data: ContactInfo | null) => {
  if (!data) {
    formContact.value = createEmptyContactForm()
    return
  }
  formContact.value = {
    categoryTag: data.categoryTag || 'Contact',
    title: data.title || '',
    email: data.email || '',
    phoneNumbers: data.phoneNumbers || '',
    officeAddress: data.officeAddress || '',
    formattedAddress: data.formattedAddress || '',
    socialLinks: Array.isArray(data.socialLinks) ? JSON.parse(JSON.stringify(data.socialLinks)) : [],
  }
}

const loadContactData = async () => {
  isLoading.value = true
  saveError.value = ''
  try {
    const [contact, messages] = await Promise.all([fetchContactInfo(), fetchMessages()])
    applyLoadedContact(contact)
    totalMessagesCount.value = messages.length
    unreadMessagesCount.value = messages.filter((m) => !m.isRead).length
  } finally {
    isLoading.value = false
  }
}

// Initial hydration (works in SSR and client navigation)
const initialContact = await fetchContactInfo()
applyLoadedContact(initialContact)

onMounted(async () => {
  const messages = await fetchMessages()
  totalMessagesCount.value = messages.length
  unreadMessagesCount.value = messages.filter((m) => !m.isRead).length
})

const hasContactDetails = computed(() => {
  const c = formContact.value
  return Boolean(c.email || c.phoneNumbers || c.formattedAddress || c.officeAddress)
})

const hasAnyValue = computed(() => {
  const c = formContact.value
  return Boolean(
    c.title ||
      c.email ||
      c.phoneNumbers ||
      c.officeAddress ||
      c.formattedAddress ||
      c.socialLinks.length > 0,
  )
})

const previewAddressHtml = computed(() => {
  const raw = formContact.value.formattedAddress || formContact.value.officeAddress
  return raw ? formatNewlinesForHtml(raw) : ''
})

const copyPlainAddressToFormatted = () => {
  formContact.value.formattedAddress = formContact.value.officeAddress
}

const addSocialLink = (preset?: SocialPreset) => {
  const nextLink: SocialLink = preset
    ? {
        name: preset.name,
        url: 'https://',
        icon: preset.icon,
        ariaLabel: preset.ariaLabel,
      }
    : {
        name: '',
        url: 'https://',
        icon: 'bi bi-link-45deg',
        ariaLabel: 'Social Link',
      }
  formContact.value.socialLinks.push(nextLink)
}

const removeSocialLink = (idx: number) => {
  formContact.value.socialLinks.splice(idx, 1)
}

const clearAllFields = () => {
  formContact.value = createEmptyContactForm()
}

const handleSaveContact = async () => {
  isSaving.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    const formatted = formContact.value.formattedAddress
      ? formatNewlinesForHtml(formContact.value.formattedAddress)
      : formContact.value.officeAddress

    const payload: Partial<ContactInfo> = {
      categoryTag: formContact.value.categoryTag.trim() || 'Contact',
      title: formContact.value.title.trim(),
      email: formContact.value.email.trim(),
      phoneNumbers: formContact.value.phoneNumbers.trim(),
      officeAddress: formContact.value.officeAddress.trim(),
      formattedAddress: formatted.trim(),
      socialLinks: formContact.value.socialLinks
        .filter((s) => s.name.trim() || s.url.trim())
        .map((s) => ({
          name: s.name.trim() || 'Social',
          url: s.url.trim() || '#',
          icon: s.icon.trim() || 'bi bi-link-45deg',
          ariaLabel: s.ariaLabel?.trim() || `${s.name.trim() || 'Social'} Link`,
        })),
    }

    const updated = await updateContact(payload)
    applyLoadedContact(updated)
    await refreshNuxtData('portfolio-bundle')

    saveSuccess.value = true
    setTimeout(() => {
      saveSuccess.value = false
    }, 4000)
  } catch (err: any) {
    console.error('Failed to update Contact Us info:', err)
    saveError.value = err?.data?.message || err?.message || 'Unable to save Contact Us details.'
  } finally {
    isSaving.value = false
  }
}
</script>

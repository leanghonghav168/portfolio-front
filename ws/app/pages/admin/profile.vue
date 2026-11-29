<template>
  <div>
    <!-- Header -->
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="font-[var(--ff-syne)] font-extrabold text-[1.8rem] mb-1">Hero Profile &amp; About Me</h1>
        <p class="text-[#6b7280] dark:text-[#9ca3af] mb-0 text-[0.85rem]">Edit your intro greeting, bio, career statement, availability badge, and social links.</p>
      </div>

      <button
        type="button"
        class="bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white font-bold text-[0.875rem] px-5 py-2.5 rounded-[10px] inline-flex items-center gap-2 border-0 shadow-[0_4px_14px_rgba(231,111,43,0.25)] cursor-pointer hover:opacity-95 disabled:opacity-60 transition-opacity"
        :disabled="isSaving"
        @click="saveAllProfileData"
      >
        <i class="bi bi-check2-circle"></i>
        <span>{{ isSaving ? 'Saving Changes...' : 'Save All Changes' }}</span>
      </button>
    </div>

    <!-- Feedback Banner -->
    <div v-if="saveSuccess" class="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2 rounded-xl px-4 py-3 mb-6">
      <i class="bi bi-check-circle-fill text-xl"></i>
      <span>Profile and About Me details updated successfully!</span>
    </div>
    <div v-if="saveError" class="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 flex items-center gap-2 rounded-xl px-4 py-3 mb-6">
      <i class="bi bi-exclamation-triangle-fill text-xl"></i>
      <span>{{ saveError }}</span>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6">
      <!-- Left Column: Forms in Tabs -->
      <div class="col-span-1 xl:col-span-8">
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 md:p-10 rounded-2xl">
          <!-- Tab Navigation -->
          <ul class="flex flex-wrap gap-2 mb-6 p-1 rounded-full bg-[#f3f4f6] dark:bg-[#1a1a22] w-fit list-none">
            <li>
              <button
                type="button"
                :class="[
                  'rounded-full text-[0.85rem] font-bold px-4 py-2 border-0 cursor-pointer transition-all',
                  activeTab === 'hero'
                    ? 'bg-[#e76f2b] text-white shadow-sm'
                    : 'bg-transparent text-[#4b5563] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white'
                ]"
                @click="activeTab = 'hero'"
              >
                Hero Section
              </button>
            </li>
            <li>
              <button
                type="button"
                :class="[
                  'rounded-full text-[0.85rem] font-bold px-4 py-2 border-0 cursor-pointer transition-all',
                  activeTab === 'about'
                    ? 'bg-[#e76f2b] text-white shadow-sm'
                    : 'bg-transparent text-[#4b5563] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white'
                ]"
                @click="activeTab = 'about'"
              >
                About Me Section
              </button>
            </li>
            <li>
              <button
                type="button"
                :class="[
                  'rounded-full text-[0.85rem] font-bold px-4 py-2 border-0 cursor-pointer transition-all',
                  activeTab === 'socials'
                    ? 'bg-[#e76f2b] text-white shadow-sm'
                    : 'bg-transparent text-[#4b5563] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white'
                ]"
                @click="activeTab = 'socials'"
              >
                Social Links
              </button>
            </li>
          </ul>

          <!-- Form 1: Hero Section -->
          <div v-show="activeTab === 'hero'">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">First Name</label>
                <input
                  v-model="formHero.firstName"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Last Name</label>
                <input
                  v-model="formHero.lastName"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Greeting Line</label>
                <input
                  v-model="formHero.greeting"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Clients Count Stat</label>
                <input
                  v-model="formHero.clientsCount"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Professional Title / Subtitle</label>
                <input
                  v-model="formHero.role"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div class="md:col-span-2">
                <AdminImageUploadField
                  v-model="formHero.portraitImg"
                  label="Hero Portrait Image"
                  folder="hero"
                  placeholder="/images/hero/profile.webp"
                  preview-shape="circle"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">"Let's Talk" CTA URL</label>
                <input
                  v-model="formHero.talkCtaUrl"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">"My Project" CTA URL</label>
                <input
                  v-model="formHero.projectCtaUrl"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>
            </div>
          </div>

          <!-- Form 2: About Me Section -->
          <div v-show="activeTab === 'about'">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Category Tag</label>
                <input
                  v-model="formAbout.categoryTag"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Availability Badge Text</label>
                <input
                  v-model="formAbout.availableBadgeText"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div class="md:col-span-2">
                <label
                  for="availabilitySwitch"
                  class="flex items-center gap-3 p-3 rounded-xl border border-[#e5e7eb] dark:border-[#262630] bg-[#f9fafb] dark:bg-[#17171d] cursor-pointer"
                >
                  <input
                    id="availabilitySwitch"
                    v-model="formAbout.isAvailableForWork"
                    class="w-4 h-4 accent-[#e76f2b] cursor-pointer"
                    type="checkbox"
                    role="switch"
                  />
                  <span class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb]">
                    Display "Available for Work" Status Badge on Public Portfolio
                  </span>
                </label>
              </div>

              <div class="md:col-span-2">
                <AdminImageUploadField
                  v-model="formAbout.portraitImg"
                  label="About Portrait Image"
                  folder="about"
                  placeholder="/images/about/profile-pic.png"
                  preview-shape="circle"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Headline</label>
                <input
                  v-model="formAbout.headline"
                  type="text"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Full Bio / Career Narrative</label>
                <textarea
                  v-model="formAbout.bioText"
                  rows="4"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                ></textarea>
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Left Specialties (one per line)</label>
                <textarea
                  v-model="leftSpecialtiesInput"
                  rows="4"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                ></textarea>
              </div>

              <div>
                <label class="block font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5">Right Specialties (one per line)</label>
                <textarea
                  v-model="rightSpecialtiesInput"
                  rows="4"
                  class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Form 3: Social Links -->
          <div v-show="activeTab === 'socials'">
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-base font-bold mb-0">Connected Social Platforms</h4>
              <button
                type="button"
                class="border border-[#e76f2b] text-[#e76f2b] hover:bg-[#e76f2b] hover:text-white rounded-full px-3 py-1 text-xs font-bold bg-transparent cursor-pointer transition-colors"
                @click="addSocialLink"
              >
                <i class="bi bi-plus-lg mr-1"></i> Add Link
              </button>
            </div>

            <div class="flex flex-col gap-3">
              <div
                v-for="(link, lIdx) in formHero.socialLinks"
                :key="lIdx"
                class="p-3 rounded-xl border border-[#e5e7eb] dark:border-[#262630] grid grid-cols-1 sm:grid-cols-12 items-center gap-3 bg-[#f9fafb] dark:bg-[#17171d]"
              >
                <div class="sm:col-span-3">
                  <input
                    v-model="link.name"
                    type="text"
                    class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="Platform Name"
                  />
                </div>
                <div class="sm:col-span-5">
                  <input
                    v-model="link.url"
                    type="url"
                    class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="Profile URL"
                  />
                </div>
                <div class="sm:col-span-3">
                  <input
                    v-model="link.icon"
                    type="text"
                    class="w-full rounded-[5px] bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-xs px-2.5 py-2 focus:border-[#e76f2b] focus:outline-none"
                    placeholder="fa-brands fa-github"
                  />
                </div>
                <div class="sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    class="w-7 h-7 rounded-full border border-red-400 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center bg-transparent cursor-pointer transition-colors"
                    title="Remove"
                    @click="removeSocialLink(lIdx)"
                  >
                    <i class="bi bi-x-lg text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Live Card Preview -->
      <div class="col-span-1 xl:col-span-4">
        <div class="bg-white dark:bg-[#121217] border border-[#e5e7eb] dark:border-[#22222a] p-6 rounded-2xl sticky top-[100px]">
          <h3 class="font-[var(--ff-syne)] font-bold text-base mb-4">Live Card Preview</h3>

          <div class="bg-[#f9fafb] dark:bg-[#17171d] border border-[#e5e7eb] dark:border-[#252530] p-6 rounded-2xl text-center">
            <div class="relative inline-block mb-4">
              <img
                v-if="(activeTab === 'about' && formAbout.portraitImg) || formHero.portraitImg"
                :src="activeTab === 'about' && formAbout.portraitImg ? formAbout.portraitImg : formHero.portraitImg"
                alt="Preview Portrait"
                class="w-[90px] h-[90px] object-cover border-[3px] border-[#e76f2b] rounded-full"
              />
              <div
                v-else
                class="w-[90px] h-[90px] border-[3px] border-dashed border-[#d1d5db] dark:border-[#374151] rounded-full flex items-center justify-center text-[#9ca3af] bg-white dark:bg-[#121217]"
              >
                <i class="bi bi-person text-3xl"></i>
              </div>
              <span
                v-if="formAbout.isAvailableForWork"
                class="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#10b981] border-2 border-white shadow-[0_0_6px_#10b981]"
                title="Available"
              ></span>
            </div>

            <h2 class="font-[var(--ff-syne)] font-extrabold text-[1.25rem] mb-1">
              {{ `${formHero.firstName} ${formHero.lastName}`.trim() || 'Your Name' }}
            </h2>
            <p class="text-[#6b7280] dark:text-[#9ca3af] text-[0.85rem] mb-4">{{ formHero.role || 'Your role / title' }}</p>

            <div class="text-[0.75rem] font-bold bg-[#d1fae5] dark:bg-[#064e3b]/30 text-[#065f46] dark:text-[#34d399] py-1 px-3 rounded-full inline-block mb-4">
              {{ formAbout.availableBadgeText || 'Available for Work' }}
            </div>

            <div v-if="formHero.socialLinks?.length" class="flex justify-center gap-2 pt-3 border-t border-[#e5e7eb] dark:border-[#252530]">
              <a
                v-for="s in formHero.socialLinks"
                :key="s.name"
                :href="s.url"
                target="_blank"
                class="w-[34px] h-[34px] rounded-full border border-[#e5e7eb] dark:border-[#2b2b36] flex items-center justify-center text-[#4b5563] dark:text-[#9ca3af] no-underline text-[0.85rem] hover:bg-[#e76f2b] hover:text-white hover:border-[#e76f2b] transition-colors"
                :title="s.name"
              >
                <i :class="s.icon"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'

definePageMeta({
  layout: 'admin'
})

const { fetchPortfolioBundle, updateHero, updateAbout } = usePortfolioApi()
const { data: portfolioData, refresh } = await fetchPortfolioBundle()

const activeTab = ref<'hero' | 'about' | 'socials'>('hero')
const isSaving = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')

const formHero = ref({
  firstName: portfolioData.value?.profile?.firstName || '',
  lastName: portfolioData.value?.profile?.lastName || '',
  greeting: portfolioData.value?.profile?.greeting || '',
  role: portfolioData.value?.profile?.role || '',
  clientsCount: portfolioData.value?.profile?.clientsCount || '',
  portraitImg: portfolioData.value?.profile?.portraitImg || '',
  talkCtaUrl: portfolioData.value?.profile?.talkCtaUrl || '#contact',
  projectCtaUrl: portfolioData.value?.profile?.projectCtaUrl || '#portfolio',
  socialLinks: JSON.parse(JSON.stringify(portfolioData.value?.profile?.socialLinks || [])),
})

const formAbout = ref({
  categoryTag: portfolioData.value?.about?.categoryTag || 'About Me',
  headline: portfolioData.value?.about?.headline || '',
  bioText: portfolioData.value?.about?.bioText || '',
  portraitImg: portfolioData.value?.about?.portraitImg || '',
  isAvailableForWork: portfolioData.value?.about?.isAvailableForWork ?? false,
  availableBadgeText: portfolioData.value?.about?.availableBadgeText || 'Available for Work',
  leftSpecialties: portfolioData.value?.about?.leftSpecialties || [],
  rightSpecialties: portfolioData.value?.about?.rightSpecialties || [],
})

const leftSpecialtiesInput = ref((formAbout.value.leftSpecialties || []).join('\n'))
const rightSpecialtiesInput = ref((formAbout.value.rightSpecialties || []).join('\n'))

const addSocialLink = () => {
  formHero.value.socialLinks.push({
    name: '',
    url: 'https://',
    icon: 'bi bi-link-45deg',
    ariaLabel: 'Social Link'
  })
}

const removeSocialLink = (idx: number) => {
  formHero.value.socialLinks.splice(idx, 1)
}

const saveAllProfileData = async () => {
  isSaving.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    formAbout.value.leftSpecialties = leftSpecialtiesInput.value.split('\n').map(s => s.trim()).filter(Boolean)
    formAbout.value.rightSpecialties = rightSpecialtiesInput.value.split('\n').map(s => s.trim()).filter(Boolean)

    await Promise.all([
      updateHero(formHero.value),
      updateAbout(formAbout.value),
    ])

    saveSuccess.value = true
    await refresh()
    setTimeout(() => {
      saveSuccess.value = false
    }, 4000)
  } catch (err: any) {
    console.error('Failed to save profile data:', err)
    saveError.value = err?.data?.message || err?.message || 'Unable to save profile details to backend.'
  } finally {
    isSaving.value = false
  }
}
</script>

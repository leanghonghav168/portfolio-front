<template>
  <section id="contact" class="bg-white dark:bg-[#0c0c0e] text-[#0f0e0e] dark:text-white transition-colors duration-300 py-12 lg:py-20 relative">
    <div class="mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1400px]:max-w-[1320px] relative">
      <div class="grid grid-cols-1 min-[992px]:grid-cols-12">
        <!-- Left Column: Contact Header & Contact Info -->
        <div class="col-span-1 min-[992px]:col-span-5 mb-12 min-[992px]:mb-0 min-[992px]:pr-6">
          <!-- Small Category Tag -->
          <span class="font-[var(--ff-manrope)] text-[15px] font-bold text-[#e76f2b] tracking-[0.02em] inline-block mb-2">
            {{ contact?.categoryTag || 'Contact' }}
          </span>

          <!-- Big Title with Amber Circle Accent Behind 'L' -->
          <div class="inline-block min-h-[120px] relative mb-12">
            <span class="absolute -top-[4px] -left-[8px] w-[68px] h-[68px] rounded-full bg-[#feb83c] z-1" aria-hidden="true"></span>
            <h2 class="font-[var(--ff-syne)] text-[clamp(2.75rem,5vw,3.8rem)] font-extrabold leading-[1.05] text-[#0f0e0e] dark:text-white tracking-[-0.02em] relative z-2 mb-0">
              <template v-if="contact?.title && contact.title !== 'Connect'">{{ contact.title }}</template>
              <template v-else>Let’s<br />connect</template>
            </h2>
          </div>

          <!-- Contact Information List -->
          <div v-if="hasContactDetails" class="flex flex-col">
            <!-- Email -->
            <div v-if="contact?.email" class="flex items-start gap-4 border-b border-[#e7e8eb] dark:border-white/8 pb-[22px] mb-[22px] transition-colors duration-300">
              <div class="text-[22px] text-[#0f0e0e] dark:text-white leading-[1.2] shrink-0 mt-[2px]">
                <i class="bi bi-envelope"></i>
              </div>
              <div class="flex flex-col">
                <span class="font-[var(--ff-manrope)] text-[13px] font-medium text-[#6b7280] dark:text-[#9ca3af] mb-1">Email us</span>
                <a
                  :href="`mailto:${contact.email}`"
                  class="font-[var(--ff-syne)] text-[16px] font-bold text-[#0f0e0e] dark:text-white leading-[1.4] transition-colors duration-200 no-underline block hover:text-[#e76f2b] dark:hover:text-[#feb83c]"
                >
                  {{ contact.email }}
                </a>
              </div>
            </div>

            <!-- Phone -->
            <div v-if="contact?.phoneNumbers" class="flex items-start gap-4 border-b border-[#e7e8eb] dark:border-white/8 pb-[22px] mb-[22px] transition-colors duration-300">
              <div class="text-[22px] text-[#0f0e0e] dark:text-white leading-[1.2] shrink-0 mt-[2px]">
                <i class="bi bi-telephone"></i>
              </div>
              <div class="flex flex-col">
                <span class="font-[var(--ff-manrope)] text-[13px] font-medium text-[#6b7280] dark:text-[#9ca3af] mb-1">Call us</span>
                <span class="font-[var(--ff-syne)] text-[16px] font-bold text-[#0f0e0e] dark:text-white leading-[1.4] block">
                  {{ contact.phoneNumbers }}
                </span>
              </div>
            </div>

            <!-- Office Address -->
            <div v-if="contact?.formattedAddress || contact?.officeAddress" class="flex items-start gap-4">
              <div class="text-[22px] text-[#0f0e0e] dark:text-white leading-[1.2] shrink-0 mt-[2px]">
                <i class="bi bi-geo-alt"></i>
              </div>
              <div class="flex flex-col">
                <span class="font-[var(--ff-manrope)] text-[13px] font-medium text-[#6b7280] dark:text-[#9ca3af] mb-1">Office address</span>
                <span
                  v-if="contact.formattedAddress"
                  class="font-[var(--ff-syne)] text-[16px] font-bold text-[#0f0e0e] dark:text-white leading-[1.4] block"
                  v-html="contact.formattedAddress"
                ></span>
                <span
                  v-else
                  class="font-[var(--ff-syne)] text-[16px] font-bold text-[#0f0e0e] dark:text-white leading-[1.4] block"
                >{{ contact.officeAddress }}</span>
              </div>
            </div>
          </div>

          <div
            v-else
            class="border border-dashed border-[#d1d5db] dark:border-white/15 bg-[#f9fafb] dark:bg-white/4 rounded-[18px] p-6 text-[#6b7280] dark:text-[#9ca3af]"
          >
            <i class="bi bi-person-lines-fill text-2xl text-[#e76f2b] block mb-2"></i>
            <p class="font-[var(--ff-syne)] font-bold text-[#0f0e0e] dark:text-white mb-1 text-[15px]">No Contact Info Configured</p>
            <p class="font-[var(--ff-manrope)] text-[13px] mb-0">Direct email, phone, and address details have not been added yet.</p>
          </div>
        </div>

        <!-- Right Column: Interactive Form & Follow Me Links -->
        <div class="col-span-1 min-[992px]:col-span-7 min-[992px]:pl-12">
          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <!-- Name Input -->
              <div class="mb-2">
                <label for="name" class="block font-[var(--ff-manrope)] text-[14px] font-semibold text-[#4b5563] dark:text-[#d1d5db] mb-1.5">Name</label>
                <input
                  id="name"
                  v-model="formData.name"
                  type="text"
                  class="w-full font-[var(--ff-manrope)] text-[15px] rounded-[12px] border border-[#d1d5db] dark:border-white/12 bg-white dark:bg-[#141417] text-[#111827] dark:text-[#f9fafb] px-[18px] py-[13px] transition-all duration-250 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] placeholder:text-[14px] focus:border-[#0f0e0e] dark:focus:border-white focus:bg-white dark:focus:bg-[#18181c] focus:shadow-[0_0_0_1px_#0f0e0e] dark:focus:shadow-[0_0_0_1px_#ffffff] focus:outline-none"
                  placeholder="Your name*"
                  required
                />
              </div>

              <!-- Email Input -->
              <div class="mb-2">
                <label for="email" class="block font-[var(--ff-manrope)] text-[14px] font-semibold text-[#4b5563] dark:text-[#d1d5db] mb-1.5">Email</label>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  class="w-full font-[var(--ff-manrope)] text-[15px] rounded-[12px] border border-[#d1d5db] dark:border-white/12 bg-white dark:bg-[#141417] text-[#111827] dark:text-[#f9fafb] px-[18px] py-[13px] transition-all duration-250 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] placeholder:text-[14px] focus:border-[#0f0e0e] dark:focus:border-white focus:bg-white dark:focus:bg-[#18181c] focus:shadow-[0_0_0_1px_#0f0e0e] dark:focus:shadow-[0_0_0_1px_#ffffff] focus:outline-none"
                  placeholder="Your email*"
                  required
                />
              </div>

              <!-- Phone Input -->
              <div class="mb-2">
                <label for="phone" class="block font-[var(--ff-manrope)] text-[14px] font-semibold text-[#4b5563] dark:text-[#d1d5db] mb-1.5">Phone</label>
                <input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  class="w-full font-[var(--ff-manrope)] text-[15px] rounded-[12px] border border-[#d1d5db] dark:border-white/12 bg-white dark:bg-[#141417] text-[#111827] dark:text-[#f9fafb] px-[18px] py-[13px] transition-all duration-250 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] placeholder:text-[14px] focus:border-[#0f0e0e] dark:focus:border-white focus:bg-white dark:focus:bg-[#18181c] focus:shadow-[0_0_0_1px_#0f0e0e] dark:focus:shadow-[0_0_0_1px_#ffffff] focus:outline-none"
                  placeholder="Your number"
                />
              </div>

              <!-- Subject Input -->
              <div class="mb-2">
                <label for="subject" class="block font-[var(--ff-manrope)] text-[14px] font-semibold text-[#4b5563] dark:text-[#d1d5db] mb-1.5">Subject*</label>
                <input
                  id="subject"
                  v-model="formData.subject"
                  type="text"
                  class="w-full font-[var(--ff-manrope)] text-[15px] rounded-[12px] border border-[#d1d5db] dark:border-white/12 bg-white dark:bg-[#141417] text-[#111827] dark:text-[#f9fafb] px-[18px] py-[13px] transition-all duration-250 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] placeholder:text-[14px] focus:border-[#0f0e0e] dark:focus:border-white focus:bg-white dark:focus:bg-[#18181c] focus:shadow-[0_0_0_1px_#0f0e0e] dark:focus:shadow-[0_0_0_1px_#ffffff] focus:outline-none"
                  placeholder="Your subject*"
                  required
                />
              </div>

              <!-- Message Input -->
              <div class="sm:col-span-2 mb-4">
                <label for="message" class="block font-[var(--ff-manrope)] text-[14px] font-semibold text-[#4b5563] dark:text-[#d1d5db] mb-1.5">Message</label>
                <textarea
                  id="message"
                  v-model="formData.message"
                  rows="5"
                  class="w-full font-[var(--ff-manrope)] text-[15px] rounded-[12px] border border-[#d1d5db] dark:border-white/12 bg-white dark:bg-[#141417] text-[#111827] dark:text-[#f9fafb] px-[18px] py-[13px] transition-all duration-250 placeholder:text-[#9ca3af] dark:placeholder:text-[#6b7280] placeholder:text-[14px] focus:border-[#0f0e0e] dark:focus:border-white focus:bg-white dark:focus:bg-[#18181c] focus:shadow-[0_0_0_1px_#0f0e0e] dark:focus:shadow-[0_0_0_1px_#ffffff] focus:outline-none resize-y min-h-[130px]"
                  placeholder="Type your message"
                  required
                ></textarea>
              </div>
            </div>

            <!-- Submit Button & Feedback -->
            <div class="flex items-center gap-4">
              <button
                type="submit"
                class="group font-[var(--ff-syne)] text-[14px] font-bold bg-[#0f0e0e] dark:bg-white text-white dark:text-[#0f0e0e] border-0 rounded-[10px] px-[30px] py-[14px] cursor-pointer transition-all duration-300 inline-flex items-center gap-2 hover:bg-[#27272a] dark:hover:bg-[#f3f4f6] dark:hover:text-black hover:-translate-y-[2px] hover:shadow-[0_10px_20px_-5px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_10px_20px_-5px_rgba(255,255,255,0.2)] disabled:opacity-60"
                :disabled="isSubmitting"
              >
                <span>{{ isSubmitting ? 'Sending...' : 'Submit' }}</span>
                <i class="bi bi-arrow-up-right text-[13px] transition-transform duration-250 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"></i>
              </button>

              <span v-if="submitSuccess" class="text-[#16a34a] font-medium text-base">
                ✓ Message sent successfully!
              </span>
              <span v-if="submitError" class="text-[#dc2626] dark:text-[#f87171] font-medium text-sm">
                {{ submitError }}
              </span>
            </div>
          </form>

          <!-- Follow Me Social Links Bar -->
          <div v-if="contact?.socialLinks?.length" class="border-t border-[#f1f2f4] dark:border-white/6 flex items-center justify-end gap-4 mt-12 pt-4">
            <span class="h-[1px] bg-[#e5e7eb] dark:bg-white/8 flex-1 hidden sm:block"></span>
            <span class="font-[var(--ff-syne)] text-[15px] font-bold text-[#0f0e0e] dark:text-white whitespace-nowrap">Follow me</span>
            <div class="flex items-center gap-4">
              <a
                v-for="social in contact.socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[16px] text-[#0f0e0e] dark:text-white transition-all duration-200 inline-flex items-center justify-center no-underline hover:-translate-y-[2px] hover:text-[#e76f2b] dark:hover:text-[#feb83c]"
                :title="social.name"
                :aria-label="social.ariaLabel || social.name"
              >
                <i :class="social.icon"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ContactInfo } from '~/model'

const props = withDefaults(
  defineProps<{
    contact?: ContactInfo | null
  }>(),
  {
    contact: null
  }
)

const hasContactDetails = computed(() => {
  const c = props.contact
  return Boolean(c && (c.email || c.phoneNumbers || c.formattedAddress || c.officeAddress))
})

const { sendContactMessage } = usePortfolioApi()

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref('')

const handleSubmit = async () => {
  isSubmitting.value = true
  submitSuccess.value = false
  submitError.value = ''
  try {
    await sendContactMessage(formData.value)
    submitSuccess.value = true
    formData.value = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    }
    setTimeout(() => {
      submitSuccess.value = false
    }, 4000)
  } catch (err) {
    console.error('Failed to send contact message:', err)
    submitError.value = 'Unable to send message right now. Please try again later.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

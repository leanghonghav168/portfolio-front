<template>
  <div class="admin-image-upload">
    <label
      v-if="label"
      class="font-bold text-[0.85rem] text-[#111827] dark:text-[#f9fafb] mb-1.5 flex items-center justify-between"
    >
      <span>
        {{ label }}
        <span v-if="required" class="text-[#ef4444]">*</span>
      </span>
      <span v-if="uploadStatusText" class="text-[0.75rem] font-semibold text-[#10b981]">
        <i class="bi bi-check-circle-fill mr-1"></i>{{ uploadStatusText }}
      </span>
    </label>

    <!-- URL Input + Upload Trigger -->
    <div class="flex items-stretch mb-2">
      <input
        :value="modelValue"
        type="text"
        :class="[
          'flex-1 min-w-0 bg-white text-black border-[1.5px] border-[#d1d5db] font-medium text-sm px-3.5 py-2.5 placeholder:text-slate-500 focus:border-[#e76f2b] focus:outline-none focus:ring-[3px] focus:ring-[#e76f2b]/25 transition-all',
          modelValue ? 'rounded-l-lg' : 'rounded-l-lg'
        ]"
        :placeholder="placeholder"
        :required="required"
        @input="onUrlInput"
      />
      <button
        type="button"
        :class="[
          'bg-gradient-to-br from-[#e76f2b] to-[#f39c12] text-white border-0 text-[0.82rem] inline-flex items-center gap-1.5 font-semibold px-3.5 cursor-pointer hover:brightness-105 disabled:opacity-60 transition-all',
          modelValue ? '' : 'rounded-r-lg'
        ]"
        :disabled="isUploading"
        @click="triggerFilePicker"
      >
        <i v-if="isUploading" class="bi bi-arrow-repeat animate-spin"></i>
        <i v-else class="bi bi-cloud-arrow-up-fill"></i>
        <span>{{ isUploading ? 'Uploading...' : 'Upload Image' }}</span>
      </button>
      <button
        v-if="modelValue"
        type="button"
        class="border-[1.5px] border-l-0 border-[#d1d5db] rounded-r-lg bg-white dark:bg-[#1e1e26] text-[#6b7280] hover:bg-[#f3f4f6] dark:hover:bg-[#2a2a36] px-2.5 cursor-pointer transition-colors"
        title="Clear image"
        @click="clearImage"
      >
        <i class="bi bi-x-lg"></i>
      </button>
    </div>

    <input
      ref="fileInputRef"
      type="file"
      accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif,image/x-icon,image/avif"
      class="hidden"
      @change="onFileChange"
    />

    <!-- Drag & Drop + Live Preview Box -->
    <div
      :class="[
        'rounded-xl p-2.5 flex items-center gap-3 border-[1.5px] border-dashed transition-colors duration-200',
        isDragging
          ? 'border-[#e76f2b] bg-[#e76f2b]/8 dark:bg-[#e76f2b]/15'
          : 'border-[#d1d5db] dark:border-[#2f2f3d] bg-[#f9fafb] dark:bg-[#181820]'
      ]"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDropFile"
    >
      <!-- Preview Thumbnail -->
      <div
        :class="[
          'bg-white dark:bg-[#121217] shrink-0 flex items-center justify-center overflow-hidden border border-[#e5e7eb] dark:border-[#2a2a36]',
          previewShapeClass,
        ]"
      >
        <img
          v-if="effectivePreviewUrl && !previewLoadError"
          :src="effectivePreviewUrl"
          alt="Image Preview"
          class="w-full h-full object-cover"
          @error="handlePreviewError"
        />
        <i v-else class="bi bi-image text-[#9ca3af] text-xl"></i>
      </div>

      <!-- Instructions / Meta -->
      <div class="flex-1 min-w-0">
        <div class="flex flex-wrap items-center gap-2 mb-0.5">
          <button
            type="button"
            class="p-0 bg-transparent border-0 text-[0.75rem] font-bold text-[#e76f2b] hover:underline cursor-pointer"
            :disabled="isUploading"
            @click="triggerFilePicker"
          >
            Choose a file
          </button>
          <span class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af]">or drag &amp; drop here (Base64 upload, max 15MB)</span>
        </div>

        <div class="text-[0.75rem] text-[#6b7280] dark:text-[#9ca3af] truncate">
          <span v-if="isBase64Value">Embedded Base64 image data ready</span>
          <span v-else-if="modelValue">{{ modelValue }}</span>
          <span v-else>PNG, JPG, WEBP, SVG, GIF, AVIF supported</span>
        </div>

        <div v-if="errorMessage" class="text-[#ef4444] text-[0.75rem] font-semibold mt-1">
          <i class="bi bi-exclamation-triangle-fill mr-1"></i>{{ errorMessage }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { usePortfolioApi } from '~/composables/usePortfolioApi'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    placeholder?: string
    folder?: string
    required?: boolean
    previewShape?: 'landscape' | 'square' | 'circle'
  }>(),
  {
    modelValue: '',
    label: '',
    placeholder: '/images/... or upload a file',
    folder: 'uploads',
    required: false,
    previewShape: 'landscape',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'uploaded', payload: { url: string; fileName: string }): void
}>()

const { apiBase, uploadBase64Image } = usePortfolioApi()

const fileInputRef = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const isUploading = ref(false)
const errorMessage = ref('')
const uploadStatusText = ref('')
const localDataUri = ref('')
const lastBackendUrl = ref('')
const previewLoadError = ref(false)

watch(
  () => props.modelValue,
  (nextVal, prevVal) => {
    previewLoadError.value = false
    if (nextVal !== prevVal && !nextVal?.startsWith('data:image/') && uploadStatusText.value === '') {
      localDataUri.value = ''
      lastBackendUrl.value = ''
    }
    if (!nextVal) {
      localDataUri.value = ''
      lastBackendUrl.value = ''
      uploadStatusText.value = ''
    }
  },
)

const isBase64Value = computed(() => {
  const val = props.modelValue || ''
  return val.startsWith('data:image/')
})

const effectivePreviewUrl = computed(() => {
  if (localDataUri.value) return localDataUri.value
  return props.modelValue || ''
})

const previewShapeClass = computed(() => {
  switch (props.previewShape) {
    case 'circle':
      return 'w-[56px] h-[56px] rounded-full'
    case 'square':
      return 'w-[54px] h-[54px] rounded-lg'
    default:
      return 'w-[76px] h-[52px] rounded-lg'
  }
})

const triggerFilePicker = () => {
  errorMessage.value = ''
  fileInputRef.value?.click()
}

const onUrlInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  localDataUri.value = ''
  uploadStatusText.value = ''
  errorMessage.value = ''
  previewLoadError.value = false
  emit('update:modelValue', target.value)
}

const clearImage = () => {
  localDataUri.value = ''
  lastBackendUrl.value = ''
  uploadStatusText.value = ''
  errorMessage.value = ''
  previewLoadError.value = false
  if (fileInputRef.value) fileInputRef.value.value = ''
  emit('update:modelValue', '')
}

const handlePreviewError = () => {
  if (lastBackendUrl.value && effectivePreviewUrl.value !== lastBackendUrl.value) {
    const backendOrigin = apiBase.replace(/\/api\/?$/, '')
    localDataUri.value = `${backendOrigin}${lastBackendUrl.value}`
    return
  }
  previewLoadError.value = true
}

const readFileAsBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Failed to read image file'))
      }
    }
    reader.onerror = () => reject(new Error('Could not read the selected file'))
    reader.readAsDataURL(file)
  })
}

const processSelectedFile = async (file: File) => {
  errorMessage.value = ''
  uploadStatusText.value = ''

  if (!file.type.startsWith('image/')) {
    errorMessage.value = 'Please select a valid image file (PNG, JPG, WEBP, SVG, GIF).'
    return
  }

  const maxSize = 15 * 1024 * 1024
  if (file.size > maxSize) {
    errorMessage.value = 'Image file exceeds the 15MB size limit.'
    return
  }

  isUploading.value = true
  try {
    const base64DataUri = await readFileAsBase64(file)
    localDataUri.value = base64DataUri
    previewLoadError.value = false

    try {
      const res = await uploadBase64Image({
        base64: base64DataUri,
        fileName: file.name,
        folder: props.folder,
      })

      if (res?.url) {
        lastBackendUrl.value = res.backendUrl || ''
        uploadStatusText.value = `Uploaded (${res.extension.toUpperCase()})`
        emit('update:modelValue', res.url)
        emit('uploaded', { url: res.url, fileName: res.fileName })
        return
      }
    } catch {
      // Backend unreachable or offline fallback: bind base64 directly so saving later still works
    }

    uploadStatusText.value = 'Base64 ready'
    emit('update:modelValue', base64DataUri)
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Failed to process image file'
  } finally {
    isUploading.value = false
    if (fileInputRef.value) fileInputRef.value.value = ''
  }
}

const onFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (file) {
    await processSelectedFile(file)
  }
}

const onDropFile = async (event: DragEvent) => {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    await processSelectedFile(file)
  }
}
</script>

<script setup lang="ts">
import { Cloud, Loader2 } from 'lucide-vue-next'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Progress } from '@/components/ui/progress'
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'update:file', file: File): void
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const isUploading = ref(false)
const progress = ref(0)

const openFileDialog = () => {
  if (isUploading.value) return
  fileInput.value?.click()
}

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  progress.value = 0
  isUploading.value = true

  emit('update:file', file)

  target.value = ''
}

// expose biar parent bisa update
defineExpose({
  setProgress(value: number) {
    progress.value = value
    if (value >= 100) {
      setTimeout(() => {
        isUploading.value = false
      }, 300)
    }
  },
})
</script>


<template>
  <Empty
    class="border border-dashed transition-all duration-300"
    :class="{ 
      'cursor-pointer hover:border-blue-400 hover:bg-blue-50/50': !isUploading,
      'opacity-100 border-blue-200 bg-blue-50/20': isUploading 
    }"
    @click="openFileDialog"
  >
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <Loader2 v-if="isUploading" class="animate-spin text-blue-600" />
        <Cloud v-else class="text-gray-400" />
      </EmptyMedia>

      <EmptyTitle :class="{ 'text-blue-700': isUploading }">
        {{ isUploading ? 'Uploading Image…' : 'Upload Image' }}
      </EmptyTitle>

      <EmptyDescription>
        {{ isUploading ? `Please wait while we process your file` : 'Click to upload image' }}
      </EmptyDescription>
    </EmptyHeader>

    <EmptyContent class="w-full max-w-sm mt-2">
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileChange"
      />

      <!-- Progress bar -->
      <div v-if="isUploading" class="w-full">
        <Progress :model-value="progress" class="h-2" />
        <div class="flex justify-between mt-2 text-xs text-blue-600 font-medium font-mono">
          <span>{{ progress }}%</span>
          <span>Uploading...</span>
        </div>
      </div>
    </EmptyContent>
  </Empty>
</template>

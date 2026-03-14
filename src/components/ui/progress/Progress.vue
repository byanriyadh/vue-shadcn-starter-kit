<script setup lang="ts">
import { type HTMLAttributes, computed } from "vue"
import { ProgressRoot, ProgressIndicator } from "reka-ui"
import { cn } from "@/lib/utils"

interface Props {
  modelValue?: number | null
  max?: number
  class?: HTMLAttributes["class"]
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  max: 100,
})

const progressValue = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined) return 0
  return props.modelValue
})
</script>

<template>
  <ProgressRoot
    v-bind="props"
    :class="
      cn(
        'relative h-2 w-full overflow-hidden rounded-full bg-gray-100',
        props.class,
      )
    "
  >
    <ProgressIndicator
      class="h-full w-full flex-1 bg-blue-600 transition-all duration-300"
      :style="`transform: translateX(-${100 - progressValue}%)`"
    />
  </ProgressRoot>
</template>

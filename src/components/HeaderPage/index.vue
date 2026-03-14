<script setup lang="ts">
import type { Component } from "vue"
import Badge from "@/components/ui/badge/Badge.vue"

defineProps<{
  title: string
  subtitle?: string
  icon?: Component
  variant?: 'card' | 'inline'
}>()
</script>

<template>
  <!-- card variant (default): has border, bg, padding — used by most pages -->
  <div
    v-if="!variant || variant === 'card'"
    class="flex justify-between bg-card p-4 rounded-md border"
  >
    <div class="flex items-start gap-4">
      <Badge v-if="icon" variant="icon" :class="subtitle ? `mt-2` : ``">
        <component :is="icon" class="w-5 h-5" />
      </Badge>
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold leading-tight">{{ title }}</h1>
        <p class="text-xs font-normal text-muted-foreground">{{ subtitle }}</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <slot />
    </div>
  </div>

  <!-- inline variant: no border/bg/padding — used inside custom headers like PostsPage -->
  <div v-else class="flex justify-between">
    <div class="flex items-start gap-3 min-w-0">
      <Badge v-if="icon" variant="icon" :class="subtitle ? `mt-0.5` : ``">
        <component :is="icon" class="w-4 h-4 sm:w-5 sm:h-5" />
      </Badge>
      <div class="min-w-0">
        <h1 class="text-lg sm:text-xl font-bold leading-tight truncate">{{ title }}</h1>
        <p class="text-xs font-normal text-muted-foreground truncate">{{ subtitle }}</p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
    <div class="space-y-6 max-w-md">
      <!-- 404 Text -->
      <h1 class="text-9xl font-extrabold tracking-tighter text-primary/10 select-none">
        404
      </h1>
      
      <div class="space-y-2 relative -top-12">
        <h2 class="text-3xl font-bold tracking-tight">
          Page not found
        </h2>
        <p class="text-muted-foreground">
          Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>
      </div>

      <div class="relative -top-8">
        <Button size="lg" @click="goHome">
          Back to Home
        </Button>
      </div>
    </div>
  </div>
</template>

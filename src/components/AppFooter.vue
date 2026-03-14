<script setup lang="ts">
import { Heart, Github, Twitter, Globe } from "lucide-vue-next"
</script>

<template>
  <footer class="border-t bg-card/80 backdrop-blur-md shrink-0">
    <div class="max-w-(--breakpoint-2xl) mx-auto px-6 py-3 flex items-center justify-between gap-4 text-xs text-muted-foreground">

      <!-- Left: brand -->
      <div class="flex items-center gap-1.5">
        <Heart class="size-3 fill-primary text-primary" />
        <span>Built with <span class="text-foreground font-medium">Base FE Vue</span></span>
      </div>

      <!-- Center: copyright -->
      <span class="hidden sm:block">© {{ new Date().getFullYear() }} All rights reserved.</span>

      <!-- Right: links -->
      <div class="flex items-center gap-3">
        <a href="#" class="hover:text-foreground transition-colors flex items-center gap-1">
          <Globe class="size-3" /> Docs
        </a>
        <a href="#" class="hover:text-foreground transition-colors flex items-center gap-1">
          <Github class="size-3" /> GitHub
        </a>
        <a href="#" class="hover:text-foreground transition-colors flex items-center gap-1">
          <Twitter class="size-3" /> Twitter
        </a>
      </div>

    </div>
  </footer>
</template>

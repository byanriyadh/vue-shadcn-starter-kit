<script setup lang="ts">
import { Database } from "lucide-vue-next";
import HeaderPage from "@/components/HeaderPage/index.vue";
</script>

<template>
  <HeaderPage
    title="Categories Management"
    class="mb-4"
    :icon="Database"
    subtitle="Manage categories data"
  >
  </HeaderPage>
</template>

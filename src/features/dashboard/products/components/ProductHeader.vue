<script setup lang="ts">
import { Database } from "lucide-vue-next";
import HeaderPage from "@/components/HeaderPage/index.vue";
</script>

<template>
  <HeaderPage
    title="Products Management"
    class="mb-4"
    :icon="Database"
    subtitle="Manage products data"
  >
  </HeaderPage>
</template>

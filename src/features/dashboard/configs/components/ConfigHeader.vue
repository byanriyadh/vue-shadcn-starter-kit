<script setup lang="ts">
import { LayoutDashboard } from "lucide-vue-next"
import { HeaderPage } from "@/components/HeaderPage"
</script>

<template>
  <HeaderPage title="Settings" :icon="LayoutDashboard" class="mb-2"
    subtitle="Manage application permissions and access">
  </HeaderPage>
</template>

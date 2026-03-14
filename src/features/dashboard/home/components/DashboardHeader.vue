<script setup lang="ts">
import { LayoutDashboard } from "lucide-vue-next"
import { HeaderPage } from "@/components/HeaderPage"
</script>

<template>
  <HeaderPage title="Welcome To Dashboard" :icon="LayoutDashboard" class="mb-4"
    subtitle="Manage application permissions and access">
  </HeaderPage>
</template>

<script setup lang="ts">
import { UserLock } from "lucide-vue-next";
import { HeaderPage } from "@/components/HeaderPage";
</script>

<template>
  <HeaderPage
    title="Roles Management"
    :icon="UserLock"
    class="mb-4"
    subtitle="Manage application roles and access"
  >
  </HeaderPage>
</template>

<script setup lang="ts">
import { User } from "lucide-vue-next";
import HeaderPage from "@/components/HeaderPage/index.vue";
</script>

<template>
  <HeaderPage
    title="Users Management"
    class="mb-4"
    :icon="User"
    subtitle="Manage application users and access"
  >
  </HeaderPage>
</template>

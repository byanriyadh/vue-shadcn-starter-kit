<script setup lang="ts">
import { ShieldUser } from "lucide-vue-next";
import { HeaderPage } from "@/components/HeaderPage";
</script>

<template>
  <HeaderPage
    title="Permissions Management"
    :icon="ShieldUser"
    class="mb-4"
    subtitle="Manage application permissions and access"
  >
  </HeaderPage>
</template>

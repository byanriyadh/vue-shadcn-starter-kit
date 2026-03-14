<script setup lang="ts">
import { ShoppingCart } from "lucide-vue-next";
import HeaderPage from "@/components/HeaderPage/index.vue";
</script>

<template>
  <HeaderPage
    title="Orders Management"
    class="mb-4"
    :icon="ShoppingCart"
    subtitle="Manage and track customer orders and their items"
  >
  </HeaderPage>
</template>

<script setup lang="ts">
import type { Column } from "@tanstack/vue-table";

interface DataTableColumnHeaderProps {
  column: Column<any, any>;
  title: string;
}

defineProps<DataTableColumnHeaderProps>();
</script>

<script lang="ts">
export default {
  inheritAttrs: false,
};
</script>

<template>
  <div>
    {{ title }}
  </div>
</template>

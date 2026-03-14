<script setup lang="ts">
import PermissionHeader from "../components/PermissionHeader.vue";
import PermissionTable from "../components/PermissionTable.vue";
import { usePermission } from "../composables/usePermission";
import PermissionWidget from "../components/PermissionWidget.vue";
import { onMounted } from "vue";

const { data, meta, updateFilters, changePage, changePageSize, load } =
  usePermission();

onMounted(async () => {
  await load();
});
</script>

<template>
  <div class="p-4 h-screen">
    <PermissionHeader />

    <PermissionWidget />

    <PermissionTable
      :data="data"
      :meta="meta"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>

<script setup lang="ts">
import RoleHeader from "../components/RoleHeader.vue";
import RoleTable from "../components/RoleTable.vue";
import RoleWidget from "../components/RoleWidget.vue";
import { useRole } from "../composables/useRole";
import { onMounted } from "vue";
const { data, meta, updateFilters, changePage, changePageSize, load } =
  useRole();

onMounted(async () => {
  await load();
});
</script>

<template>
  <div class="p-4 h-screen">
    <RoleHeader />

    <RoleWidget />

    <RoleTable
      :data="data"
      :meta="meta"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>

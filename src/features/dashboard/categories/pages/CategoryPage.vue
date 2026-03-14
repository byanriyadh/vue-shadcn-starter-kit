<script setup lang="ts">
import { onMounted } from "vue";
import CategoryHeader from "../components/CategoryHeader.vue";
import CategoryWidget from "../components/CategoryWidget.vue";
import CategoryTable from "../components/CategoryTable.vue";
import { useCategory } from "../composables/useCategory";

const { data, meta, load, changePage, changePageSize, updateFilters } =
  useCategory();

onMounted(() => {
  load();
});
</script>

<template>
  <div class="p-4 h-screen">
    <CategoryHeader />

    <CategoryWidget :total="meta.total" class="mb-4" />

    <CategoryTable
      :data="data"
      :meta="meta"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import ProductHeader from "../components/ProductHeader.vue";
import ProductWidget from "../components/ProductWidget.vue";
import ProductTable from "../components/ProductTable.vue";
import { useProduct } from "../composables/useProduct";

const { data, meta, load, changePage, changePageSize, updateFilters } =
  useProduct();

onMounted(() => {
  load();
});
</script>

<template>
  <div class="p-4 h-screen">
    <ProductHeader />

    <ProductWidget :total="meta.total" class="mb-4" />

    <ProductTable
      :data="data"
      :meta="meta"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import OrderHeader from "../components/OrderHeader.vue";
import OrderWidget from "../components/OrderWidget.vue";
import OrderTable from "../components/OrderTable.vue";
import { useOrder } from "../composables/useOrder";

const {
  data,
  meta,
  load,
  changePage,
  changePageSize,
  updateFilters,
  countries,
  regions,
  states,
  cities,
} = useOrder();

import { computed } from "vue";
const totalSales = computed(() => {
  return data.value.reduce((acc, order) => acc + (order.total_amount || 0), 0);
});

onMounted(() => {
  load();
});
</script>

<template>
  <div class="p-4 h-screen overflow-auto">
    <OrderHeader />

    <OrderWidget :total="meta.total" :totalSales="totalSales" class="mb-4" />

    <OrderTable
      :data="data"
      :meta="meta"
      :countries="countries"
      :regions="regions"
      :states="states"
      :cities="cities"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />
  </div>
</template>

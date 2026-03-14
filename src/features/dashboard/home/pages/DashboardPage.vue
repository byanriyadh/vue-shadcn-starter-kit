<script setup lang="ts">
import DashboardHeader from "../components/DashboardHeader.vue";
import UserGrowthChart from "../components/UserGrowthChart.vue";
import UserStatusChart from "../components/UserStatusChart.vue";
import ProductStockChart from "../components/ProductStockChart.vue";
import ProductCategoryChart from "../components/ProductCategoryChart.vue";
import RecentActivityFeed from "../components/RecentActivityFeed.vue";
import TopProductsTable from "../components/TopProductsTable.vue";
</script>

<template>
  <div class="p-4 min-h-screen space-y-4">
    <DashboardHeader />

    <!-- Charts Row 1 -->
    <div class="grid lg:grid-cols-4 gap-4">
      <UserGrowthChart />
      <UserStatusChart />
      <ProductStockChart />
    </div>

    <!-- Charts Row 2 -->
    <div class="grid lg:grid-cols-4 gap-4">
      <ProductCategoryChart />
      <RecentActivityFeed />
    </div>

    <!-- Row 3: Top Products -->
    <div class="grid lg:grid-cols-4 gap-4 pb-4">
      <TopProductsTable />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import {
  ShoppingCart,
  TrendingUp,
  Activity,
  DollarSign,
} from "lucide-vue-next";

defineProps<{
  total: number;
  totalSales: number;
}>();

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
};
</script>

<template>
  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
    <!-- Total Records -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">Total Orders</h1>
          <p
            class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2"
          >
            Total recorded orders in the system
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <ShoppingCart />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold">
        <Badge variant="transparent" class="text-lg">
          {{ total || 0 }}
        </Badge>
      </CardContent>
    </Card>

    <!-- Status Overview -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">Status Overview</h1>
          <p
            class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2"
          >
            Currently active vs delivered mapping
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Activity />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent"> Active: {{ total || 0 }} </Badge>
        <Badge variant="transparent"> Delivered: 0 </Badge>
      </CardContent>
    </Card>

    <!-- Total Sales -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">Total Sales (Current)</h1>
          <p
            class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2"
          >
            Sum of visible orders on current page
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <DollarSign />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          {{ formatCurrency(totalSales) }}
        </Badge>
      </CardContent>
    </Card>

    <!-- Avg Order Value -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">Avg. Order Value</h1>
          <p
            class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2"
          >
            Average value of orders on current page
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <TrendingUp />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          {{ formatCurrency(total > 0 ? totalSales / total : 0) }}
        </Badge>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { VisSingleContainer, VisDonut } from "@unovis/vue";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import { Layers } from "lucide-vue-next";

type DataRecord = { name: string; value: number; color: string };

const data: DataRecord[] = [
  { name: "In Stock", value: 65, color: "var(--chart-1)" },
  { name: "Low Stock", value: 20, color: "var(--chart-2)" },
  { name: "Out of Stock", value: 15, color: "var(--chart-3)" },
];

const value = (d: DataRecord) => d.value;
const color = (d: DataRecord) => d.color;
</script>

<template>
  <Card class="lg:col-span-1 p-5 border flex flex-col h-full">
    <CardTitle class="flex justify-between items-start mb-4">
      <div class="flex flex-col">
        <h1 class="text-lg font-semibold">Stock Level</h1>
        <p class="text-[10px] text-muted-foreground leading-tight">
          Ketersediaan produk gudang
        </p>
      </div>
      <Badge variant="icon" class="shrink-0 size-8">
        <Layers class="size-4" />
      </Badge>
    </CardTitle>
    <CardContent class="flex flex-col items-center flex-1 justify-center p-0">
      <div class="h-[250px] w-full relative flex items-center justify-center">
        <div class="size-[250px]">
          <VisSingleContainer :data="data" class="w-full h-full">
            <VisDonut
              :value="value"
              :arcWidth="155"
              :showLabels="false"
              :color="color"
              :cornerRadius="0"
              :padAngle="0.02"
            />
          </VisSingleContainer>
        </div>
      </div>
      <div class="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-4 px-2">
        <div
          v-for="item in data"
          :key="item.name"
          class="flex flex-col items-center"
        >
          <div class="flex items-center gap-1.5">
            <div
              class="size-1.5 rounded-full"
              :style="{ backgroundColor: item.color }"
            ></div>
            <span
              class="text-[8px] font-bold text-muted-foreground uppercase tracking-wider"
              >{{ item.name }}</span
            >
          </div>
          <span class="text-xs font-black">{{ item.value }}%</span>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.unovis-single-container {
  --vis-tooltip-background-color: var(--popover);
  --vis-tooltip-border-color: var(--border);
  --vis-tooltip-text-color: var(--popover-foreground);
}
</style>

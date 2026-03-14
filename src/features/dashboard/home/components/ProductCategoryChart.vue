<script setup lang="ts">
import { VisXYContainer, VisStackedBar, VisAxis, VisTooltip } from "@unovis/vue";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import { Package } from "lucide-vue-next";

type DataRecord = { category: string; count: number };

const data: DataRecord[] = [
  { category: "Electronics", count: 42 },
  { category: "Furniture", count: 28 },
  { category: "Clothing", count: 35 },
  { category: "Sports", count: 18 },
  { category: "Books", count: 22 },
];

const x = (_d: DataRecord, i: number) => i;
const y = (d: DataRecord) => d.count;
const xTickFormat = (i: number) => data[i]?.category ?? "";
</script>

<template>
  <Card class="lg:col-span-2 p-6 gap-6 border">
    <CardTitle class="flex justify-between items-start">
      <div class="flex flex-col min-h-14">
        <h1 class="text-xl font-normal">Product Categories</h1>
        <p class="text-xs font-normal text-muted-foreground max-w-sm line-clamp-2">
          Distribusi jumlah produk berdasarkan kategori utama
        </p>
      </div>
      <Badge variant="icon" class="mt-1">
        <Package />
      </Badge>
    </CardTitle>
    <CardContent>
      <div class="h-[250px] w-full mt-4">
        <VisXYContainer :data="data" :padding="{ top: 10, right: 10, bottom: 20, left: 10 }">
          <VisStackedBar 
            :x="x" 
            :y="y" 
            color="var(--primary)" 
            :roundedCorners="4"
            :barWidth="20"
          />
          <VisAxis type="x" :tickFormat="xTickFormat" :gridLine="false" />
          <VisAxis type="y" :gridLine="true" :numTicks="5" />
          <VisTooltip :template="(d: DataRecord) => `${d.category}: ${d.count} products`" />
        </VisXYContainer>
      </div>
    </CardContent>
  </Card>
</template>

<style scoped>
.unovis-xy-container {
  --vis-axis-grid-color: var(--border);
  --vis-axis-tick-label-color: var(--muted-foreground);
  --vis-tooltip-background-color: var(--popover);
  --vis-tooltip-border-color: var(--border);
  --vis-tooltip-text-color: var(--popover-foreground);
}
</style>

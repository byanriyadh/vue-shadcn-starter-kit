<script setup lang="ts">
import { VisXYContainer, VisArea, VisAxis, VisCrosshair, VisTooltip } from "@unovis/vue";
import { CurveType } from "@unovis/ts";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import { TrendingUp } from "lucide-vue-next";

const data = [
  { month: "Jan", users: 400, previous: 350 },
  { month: "Feb", users: 300, previous: 450 },
  { month: "Mar", users: 600, previous: 400 },
  { month: "Apr", users: 800, previous: 550 },
  { month: "May", users: 700, previous: 600 },
  { month: "Jun", users: 900, previous: 750 },
  { month: "Jul", users: 1200, previous: 850 },
];

const x = (_d: any, i: number) => i;
const y = [
  (d: any) => d.users,
  (d: any) => d.previous,
];
const xTickFormat = (i: number) => data[i]?.month ?? "";
</script>

<template>
  <Card class="lg:col-span-2 p-6 gap-6 border">
    <CardTitle class="flex justify-between items-start">
      <div class="flex flex-col min-h-14">
        <h1 class="text-xl font-normal">User Onboarding</h1>
        <p class="text-xs font-normal text-muted-foreground max-w-sm line-clamp-2">
          Pertumbuhan pengguna bulanan dibandingkan dengan periode sebelumnya
        </p>
      </div>
      <Badge variant="icon" class="mt-1">
        <TrendingUp />
      </Badge>
    </CardTitle>
    <CardContent>
      <div class="h-[300px] w-full mt-4">
        <VisXYContainer :data="data" :padding="{ top: 10, right: 10, bottom: 20, left: 10 }">
          <VisArea 
            :x="x" 
            :y="y[1]" 
            color="var(--chart-2)" 
            :opacity="0.1" 
            :curveType="CurveType.MonotoneX"
          />
          <VisArea 
            :x="x" 
            :y="y[0]" 
            color="var(--primary)" 
            :opacity="0.2" 
            :curveType="CurveType.MonotoneX"
          />
          <VisAxis type="x" :tickFormat="xTickFormat" :gridLine="false" />
          <VisAxis type="y" :gridLine="true" :numTicks="5" />
          <VisCrosshair :template="(d: any) => `${d.month}: ${d.users} (vs ${d.previous})`" />
          <VisTooltip />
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

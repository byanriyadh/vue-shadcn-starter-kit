<script setup lang="ts">
import {
  Card,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import Badge from "@/components/ui/badge/Badge.vue"
import { Database, TrendingUp, Activity } from "lucide-vue-next"

defineProps<{
  total?: number
}>()
</script>

<template>
  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
    <!-- Total Records -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Total Categories
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Total recorded categories in the system
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Database />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold">
        <Badge variant="transparent" class="text-lg">
          {{ total || 0 }}
        </Badge>
      </CardContent>
    </Card>

    <!-- Active vs Inactive Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Status Overview
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Currently active vs inactive mapping
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Activity />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Active: {{ total || 0 }}
        </Badge>
        <Badge variant="transparent">
          Inactive: 0
        </Badge>
      </CardContent>
    </Card>

    <!-- This Month Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Added This Month
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Number of new categories recorded this month
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <TrendingUp />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Count: 0
        </Badge>
      </CardContent>
    </Card>

    <!-- This Week Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Added This Week
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Number of new categories recorded this week
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <TrendingUp />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Count: 0
        </Badge>
      </CardContent>
    </Card>
  </div>
</template>

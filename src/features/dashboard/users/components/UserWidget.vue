<script setup lang="ts">
import { computed } from "vue"
import {
  Card,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import Badge from "@/components/ui/badge/Badge.vue"
import {
  Users,
  Calendars,
  Calendar,
  Activity,
  TrendingUp,
  TrendingDown,
} from "lucide-vue-next"

const props = defineProps<{
  data: {
    total_users: number
    active_users: number
    inactive_users: number
    this_month_users: number
    last_month_users: number
    this_week_users: number
    last_week_users: number
  }
}>()

/* ---------- helpers ---------- */
const percent = (current: number, prev: number) => {
  if (!prev || prev === 0) return 0
  return Math.round(((current - prev) / prev) * 100)
}

const monthGrowth = computed(() =>
  percent(props.data.this_month_users, props.data.last_month_users)
)

const weekGrowth = computed(() =>
  percent(props.data.this_week_users, props.data.last_week_users)
)
</script>

<template>
  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
    <!-- Total Users -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Total Users
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Total seluruh akun pengguna yang terdaftar di sistem
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Users />
        </Badge>
      </CardTitle>

      <CardContent class="font-bold">
        <Badge variant="transparent" class="text-lg">
          {{ data.total_users }}
        </Badge>
      </CardContent>
    </Card>

    <!-- Active vs Inactive -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Active vs Inactive
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Perbandingan pengguna aktif dan tidak aktif berdasarkan status login
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Activity />
        </Badge>
      </CardTitle>

      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Active: {{ data.active_users }}
        </Badge>
        <Badge variant="transparent">
          Inactive: {{ data.inactive_users }}
        </Badge>
      </CardContent>
    </Card>

    <!-- New Users This Month -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            New Users This Month
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Jumlah pengguna baru yang terdaftar bulan ini dibanding bulan sebelumnya
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Calendars />
        </Badge>
      </CardTitle>

      <CardContent class="font-bold flex gap-2 items-center flex-wrap">
        <Badge variant="transparent">
          This Month: {{ data.this_month_users }}
        </Badge>
        <Badge variant="transparent">
          Last Month: {{ data.last_month_users }}
        </Badge>

        <Badge
          v-if="monthGrowth >= 0"
          class="border-transparent bg-green-600/10 text-green-600 text-xs"
        >
          <TrendingUp class="size-4" />
          {{ monthGrowth }}%
        </Badge>

        <Badge
          v-else
          class="border-transparent bg-destructive/10 text-destructive text-xs"
        >
          <TrendingDown class="size-4" />
          {{ Math.abs(monthGrowth) }}%
        </Badge>
      </CardContent>
    </Card>

    <!-- New Users This Week -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            New Users This Week
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Jumlah pengguna baru minggu ini dibanding minggu lalu
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Calendar />
        </Badge>
      </CardTitle>

      <CardContent class="font-bold flex gap-2 items-center flex-wrap">
        <Badge variant="transparent">
          This Week: {{ data.this_week_users }}
        </Badge>
        <Badge variant="transparent">
          Last Week: {{ data.last_week_users }}
        </Badge>

        <Badge
          v-if="weekGrowth >= 0"
          class="border-transparent bg-green-600/10 text-green-600 text-xs"
        >
          <TrendingUp class="size-4" />
          {{ weekGrowth }}%
        </Badge>

        <Badge
          v-else
          class="border-transparent bg-destructive/10 text-destructive text-xs"
        >
          <TrendingDown class="size-4" />
          {{ Math.abs(weekGrowth) }}%
        </Badge>
      </CardContent>
    </Card>
  </div>
</template>

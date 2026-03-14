<script setup lang="ts">
import {
  Card,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import Badge from "@/components/ui/badge/Badge.vue"
import { User } from "lucide-vue-next"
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
          <User />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold">
        <Badge variant="transparent" class="text-lg">
          11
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
          <User />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Active: 30
        </Badge>
        <Badge variant="transparent">
          Inactive: 30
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
          <User />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2">
        <Badge variant="transparent">
          This Month: 30
        </Badge>
        <Badge variant="transparent">
          Last Month: 30
        </Badge>
        <Badge variant="transparent">
          18%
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
          <User />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2">
        <Badge variant="transparent">
          This Week: 30
        </Badge>
        <Badge variant="transparent">
          Last Week: 30
        </Badge>
        <Badge variant="transparent">
          18%
        </Badge>
      </CardContent>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Badge from "@/components/ui/badge/Badge.vue";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Clock, UserPlus, Package, Settings } from "lucide-vue-next";

const activities = [
  {
    id: 1,
    user: "Abyan Riyadh",
    avatar: "https://github.com/shadcn.png",
    action: "added a new product",
    target: "Laptop Pro 14",
    time: "2 mins ago",
    icon: Package,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    id: 2,
    user: "Sarah Chen",
    avatar: null,
    action: "registered as a new",
    target: "Vendor",
    time: "15 mins ago",
    icon: UserPlus,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    id: 3,
    user: "System Admin",
    avatar: null,
    action: "updated global",
    target: "Configurations",
    time: "1 hour ago",
    icon: Settings,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    id: 4,
    user: "John Doe",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    action: "changed role for",
    target: "Admin Team",
    time: "3 hours ago",
    icon: Settings,
    color: "bg-purple-500/10 text-purple-600",
  },
];
</script>

<template>
  <Card class="lg:col-span-2 p-6 gap-6 border">
    <CardTitle class="flex justify-between items-start">
      <div class="flex flex-col min-h-14">
        <h1 class="text-xl font-normal">Recent Activity</h1>
        <p class="text-xs font-normal text-muted-foreground max-w-sm line-clamp-2">
          Riwayat aktivitas terbaru dari pengguna dan sistem
        </p>
      </div>
      <Badge variant="icon" class="mt-1">
        <Clock />
      </Badge>
    </CardTitle>
    <CardContent>
      <div class="flex flex-col gap-4 mt-2">
        <div 
          v-for="activity in activities" 
          :key="activity.id"
          class="flex items-center gap-4 p-3 rounded-xl hover:bg-muted/30 transition-all border border-transparent hover:border-border/50 group"
        >
          <div class="relative shrink-0">
            <Avatar class="size-10 border shadow-sm">
              <AvatarImage :src="activity.avatar ?? ''" :alt="activity.user" />
              <AvatarFallback class="text-[10px] bg-primary/5 text-primary font-bold">
                {{ activity.user.slice(0, 2).toUpperCase() }}
              </AvatarFallback>
            </Avatar>
            <div :class="['absolute -bottom-1 -right-1 p-1 rounded-full border-2 border-background shadow-sm', activity.color]">
              <component :is="activity.icon" class="size-2.5" />
            </div>
          </div>
          <div class="flex flex-col flex-1 min-w-0">
            <div class="flex items-baseline justify-between gap-2">
              <span class="text-sm font-semibold truncate">{{ activity.user }}</span>
              <span class="text-[10px] text-muted-foreground whitespace-nowrap">{{ activity.time }}</span>
            </div>
            <p class="text-xs text-muted-foreground truncate">
              {{ activity.action }} <span class="text-foreground font-medium underline decoration-primary/30 underline-offset-2">{{ activity.target }}</span>
            </p>
          </div>
        </div>
        <button class="text-xs font-medium text-primary hover:underline mt-2 text-center w-full py-2.5 bg-primary/5 rounded-xl border border-primary/10 hover:bg-primary/10 transition-all active:scale-[0.98]">
          View All Activities
        </button>
      </div>
    </CardContent>
  </Card>
</template>

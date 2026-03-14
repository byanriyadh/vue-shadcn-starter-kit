<script setup lang="ts">
import type { Component } from "vue";

import { ref } from "vue";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import * as LucideIcons from "lucide-vue-next";

const resolveIcon = (iconName: any) => {
  if (!iconName) return null;
  if (typeof iconName !== 'string') return iconName;
  return (LucideIcons as any)[iconName] || null;
};

const props = defineProps<{
  teams: {
    name: string;
    logo: Component | string;
    plan: string;
  }[];
}>();

const activeTeam = ref(props.teams[0]);
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <SidebarMenuButton
        size="default"
        class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground border border-primary/5 hover:bg-primary/5 transition-all"
      >
        <div
          v-if="activeTeam"
          class="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20"
        >
          <component :is="resolveIcon(activeTeam.logo)" class="size-4" />
        </div>
        <div
          v-if="activeTeam"
          class="grid flex-1 text-left text-sm leading-tight"
        >
          <span class="truncate font-semibold text-foreground">
            Dashboard
          </span>
          <span
            class="truncate text-[11px] text-muted-foreground font-medium uppercase tracking-tight"
            >Administrator</span
          >
        </div>
      </SidebarMenuButton>
    </SidebarMenuItem>
  </SidebarMenu>
</template>

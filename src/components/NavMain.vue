<script setup lang="ts">
import { ChevronRight } from "lucide-vue-next";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { RouterLink, useRoute } from "vue-router";
import * as LucideIcons from "lucide-vue-next";
import type { Component } from "vue";

const resolveIcon = (iconName: any) => {
  if (!iconName) return null;
  if (typeof iconName !== 'string') return iconName;
  return (LucideIcons as any)[iconName] || null;
};

defineProps<{
  items:
    | {
        name: string;
        url: string;
        icon?: Component | string | null;
        children?: {
          name: string;
          url: string;
          icon?: Component | string | null;
        }[];
      }[]
    | null;
}>();

const route = useRoute();

const isChildActive = (item: any) => {
  if (!item.children) return false;
  return item.children.some((child: any) => route.path.startsWith(child.url));
};
</script>

<template>
  <SidebarGroup>
    <SidebarGroupLabel
      class="px-0 py-4 uppercase tracking-wider text-[10px] font-bold"
    >
      Main Menu
    </SidebarGroupLabel>
    <SidebarMenu class="gap-1">
      <Collapsible
        v-for="item in items"
        :key="item.name"
        as-child
        :default-open="true"
        class="group/collapsible"
      >
        <SidebarMenuItem>
          <SidebarGroupLabel
            v-if="item.name === 'Settings'"
            class="px-0 py-4 uppercase tracking-wider text-[10px] font-bold"
          >
            Others
          </SidebarGroupLabel>
          <SidebarGroupLabel
            v-if="item.name === 'User Management'"
            class="px-0 py-4 uppercase tracking-wider text-[10px] font-bold"
          >
            Supports
          </SidebarGroupLabel>

          <SidebarMenuButton
            v-if="!item.children || item.children.length === 0"
            as-child
            :is-active="route.path.startsWith(item.url)"
            class="text-sm font-medium hover:bg-primary/5 hover:text-primary transition-colors"
          >
            <RouterLink :to="item.url">
              <component
                :is="resolveIcon(item.icon)"
                v-if="item.icon"
                class="size-5 opacity-80"
              />
              <span>{{ item.name }}</span>
            </RouterLink>
          </SidebarMenuButton>
          <Collapsible
            v-else
            as-child
            :default-open="true"
            class="group/collapsible"
          >
            <div>
              <CollapsibleTrigger as-child>
                <SidebarMenuButton
                  :tooltip="item.name"
                  :is-active="isChildActive(item)"
                  class="text-sm font-medium hover:bg-primary/5 hover:text-primary transition-colors cursor-pointer"
                >
                  <component
                    :is="resolveIcon(item.icon)"
                    v-if="item.icon"
                    class="size-10 opacity-80"
                  />
                  <span>{{ item.name }}</span>
                  <ChevronRight
                    class="ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 opacity-50"
                  />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub class="mt-1 ml-4 border-l border-primary/10">
                  <SidebarMenuSubItem
                    v-for="subItem in item.children"
                    :key="subItem.name"
                  >
                    <SidebarMenuSubButton as-child>
                      <RouterLink :to="subItem.url">
                        <component
                          :is="resolveIcon(subItem.icon)"
                          v-if="subItem.icon"
                          class="size-4 opacity-70"
                        />
                        <span>{{ subItem.name }}</span>
                      </RouterLink>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </div>
          </Collapsible>
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  </SidebarGroup>
</template>

<script setup lang="ts">
import NavMain from "@/components/NavMain.vue";
import TeamSwitcher from "@/components/TeamSwitcher.vue";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar";
import type { SidebarProps } from "@/components/ui/sidebar";
import NavUser from "./NavUser.vue";
import { GalleryVerticalEnd } from "lucide-vue-next";
import { menus } from "@/config/menu";

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsible: "icon",
});

const teams = [
  { name: "Base FE Vue", logo: GalleryVerticalEnd, plan: "Workspace" },
];

const user = {
  name: "John Doe",
  email: "admin",
  avatar: "",
};
</script>

<template>
  <Sidebar v-bind="props">
    <SidebarHeader>
      <TeamSwitcher :teams="teams" />
    </SidebarHeader>
    <SidebarContent>
      <NavMain :items="menus" />
    </SidebarContent>
    <SidebarFooter>
      <NavUser :user="user" />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>

import {
  Users,
  ShieldUser,
  Lock,
  LayoutDashboard,
  Settings,
  List,
  Barcode,
  Tag,
} from "lucide-vue-next";
import type { Component } from "vue";

export interface MenuItem {
  name: string;
  url: string;
  icon?: Component;
  children?: MenuItem[];
}

export const menus: MenuItem[] = [
  {
    name: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Product Management",
    url: "#",
    icon: Barcode,
    children: [
      { name: "Categories", url: "/categories", icon: Tag },
      { name: "Products", url: "/products", icon: List },
    ],
  },
  {
    name: "User Management",
    url: "#",
    icon: Users,
    children: [
      { name: "Users", url: "/users", icon: Users },
      { name: "Roles", url: "/roles", icon: ShieldUser },
      { name: "Permissions", url: "/permissions", icon: Lock },
    ],
  },
  {
    name: "Settings",
    url: "/configs",
    icon: Settings,
  },
];

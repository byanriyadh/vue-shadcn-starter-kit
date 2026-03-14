<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Bell, Sun, Moon, Palette, Check, Languages } from "lucide-vue-next";
import { useDark, useToggle } from "@vueuse/core";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Dark Mode
const isDark = useDark();
const toggleDark = useToggle(isDark);

// Notifications
const notifications = ref([
  {
    id: 1,
    title: "New Article",
    description: "Your article has been published.",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    title: "System Update",
    description: "Maintenance scheduled for tonight.",
    time: "1h ago",
    unread: true,
  },
  {
    id: 3,
    title: "New User",
    description: "A new user has registered.",
    time: "3h ago",
    unread: false,
  },
]);

// Languages
const languages = [
  { code: "en", name: "English" },
  { code: "id", name: "Bahasa Indonesia" },
];
const currentLang = ref("en");

// Theme Colors
const themeClasses = [
  "theme-violet",
  "theme-emerald",
  "theme-rose",
  "theme-amber",
  "theme-monochrome",
];
const themes = [
  { name: "Ocean", primary: "oklch(0.7 0.18 240)", className: "" },
  { name: "Violet", primary: "oklch(0.541 0.281 293.009)", className: "theme-violet" },
  {
    name: "Emerald",
    primary: "oklch(0.6 0.2 160)",
    className: "theme-emerald",
  },
  { name: "Rose", primary: "oklch(0.6 0.25 15)", className: "theme-rose" },
  { name: "Amber", primary: "oklch(0.7 0.2 60)", className: "theme-amber" },
  {
    name: "Monochrome",
    primary: "oklch(0.205 0 0)",
    className: "theme-monochrome",
  },
];
const currentTheme = ref("Ocean");

const setTheme = (theme: (typeof themes)[0]) => {
  currentTheme.value = theme.name;
  localStorage.setItem("app-theme-color", theme.name);

  const html = document.documentElement;
  // Remove all theme classes and inline overrides
  html.classList.remove(...themeClasses);
  html.style.removeProperty("--primary");

  // Add the new theme class (Default has no class, uses :root)
  if (theme.className) {
    html.classList.add(theme.className);
  }
};

onMounted(() => {
  const savedTheme = localStorage.getItem("app-theme-color");
  if (savedTheme) {
    const theme = themes.find((t) => t.name === savedTheme);
    if (theme) setTheme(theme);
  }
});
</script>

<template>
  <div class="flex items-center gap-2">
    <!-- Theme Color Switcher -->
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="icon" class="rounded-full">
          <Palette class="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-48">
        <DropdownMenuLabel>Theme Color</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          v-for="theme in themes"
          :key="theme.name"
          @click="setTheme(theme)"
          class="flex items-center justify-between"
        >
          <div class="flex items-center gap-2">
            <div
              class="size-4 rounded-full"
              :style="{ backgroundColor: theme.primary }"
            />
            <span>{{ theme.name }}</span>
          </div>
          <Check v-if="currentTheme === theme.name" class="size-4" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <!-- Dark Mode Toggle -->
    <Button
      variant="ghost"
      size="icon"
      class="rounded-full"
      @click="toggleDark()"
    >
      <Sun v-if="isDark" class="size-5" />
      <Moon v-else class="size-5" />
    </Button>

    <!-- Language Switcher -->
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="icon" class="rounded-full">
          <Languages class="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-48">
        <DropdownMenuLabel>Language</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          v-for="lang in languages"
          :key="lang.code"
          @click="currentLang = lang.code"
          class="flex items-center justify-between"
        >
          <div class="flex items-center gap-2">
            <span>{{ lang.name }}</span>
          </div>
          <Check v-if="currentLang === lang.code" class="size-4" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <!-- Notifications -->
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" size="icon" class="relative rounded-full">
          <Bell class="size-5" />
          <Badge
            v-if="notifications.some((n) => n.unread)"
            class="absolute -top-1 -right-1 px-1 min-w-4 h-4 flex items-center justify-center text-[10px]"
          >
            {{ notifications.filter((n) => n.unread).length }}
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-80">
        <DropdownMenuLabel class="flex items-center justify-between">
          <span>Notifications</span>
          <Button variant="link" class="text-xs h-auto p-0"
            >Mark all as read</Button
          >
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div class="max-h-80 overflow-y-auto">
          <DropdownMenuItem
            v-for="notif in notifications"
            :key="notif.id"
            class="flex flex-col items-start gap-1 p-3 cursor-default"
          >
            <div class="flex items-center justify-between w-full">
              <span
                :class="[
                  'font-medium',
                  notif.unread ? 'text-foreground' : 'text-muted-foreground',
                ]"
              >
                {{ notif.title }}
              </span>
              <span class="text-[10px] text-muted-foreground">{{
                notif.time
              }}</span>
            </div>
            <p class="text-xs text-muted-foreground line-clamp-2">
              {{ notif.description }}
            </p>
          </DropdownMenuItem>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          class="justify-center text-xs text-primary font-medium"
        >
          View all notifications
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from "@/components/AppSidebar.vue"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Home } from "lucide-vue-next"
import { computed } from "vue"
import { useRoute } from "vue-router"
import NavActions from "@/components/NavActions.vue"
import NavUser from "@/components/NavUser.vue"
import AppFooter from "@/components/AppFooter.vue"
import { menus } from '@/config/menu'

const route = useRoute()
const hideFooter = computed(() => ['posts-new', 'posts-edit'].includes(route.name as string))

const user = {
  name: 'John Doe',
  email: 'admin',
  avatar: '',
}

const findMenuItem = (path: string, items = menus): any => {
  for (const item of items) {
    if (item.url === path) return item
    if (item.children) {
      const found: any = findMenuItem(path, item.children)
      if (found) return found
    }
  }
  return null
}

const breadcrumbs = computed(() => {
  const pathNodes = route.path.split('/').filter(Boolean)
  const items = pathNodes.map((node, index) => {
    const path = '/' + pathNodes.slice(0, index + 1).join('/')
    const menuItem = findMenuItem(path)
    const name = menuItem?.name || (node.charAt(0).toUpperCase() + node.slice(1).replace(/-/g, ' '))
    const icon = menuItem?.icon
    const isLast = index === pathNodes.length - 1
    return { name, path, isLast, icon }
  })
  
  // Add Home if not already there
  if (items.length === 0 || (items[0] && items[0].path !== '/dashboard')) {
     // but we are in dashboard, so maybe just show the path from /dashboard
  }
  
  return items
})
</script>

<template>
  <SidebarProvider :default-open="true">
    <AppSidebar />
    <SidebarInset class="flex flex-col h-screen overflow-hidden">
      <!-- Fixed Header -->
      <header
        class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b justify-between bg-card z-20">
        <div class="flex items-center gap-2 px-4">
          <SidebarTrigger class="-ml-1" />
          <Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem class="hidden sm:block">
                <BreadcrumbLink href="/dashboard/home" class="flex items-center gap-1">
                  <Home class="size-3.5" />
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <template v-for="item in breadcrumbs" :key="item.path">
                <BreadcrumbSeparator class="hidden sm:block" v-if="item.name.toLowerCase() !== 'dashboard'" />
                <BreadcrumbItem v-if="item.name.toLowerCase() !== 'dashboard'">
                  <BreadcrumbLink v-if="item && !item.isLast" :href="item.path" class="flex items-center gap-1">
                    <component :is="item.icon" v-if="item.icon" class="size-3.5" />
                    {{ item.name }}
                  </BreadcrumbLink>
                  <div v-else-if="item" class="flex items-center gap-1">
                    <component :is="item.icon" v-if="item.icon" class="size-3.5" />
                    <BreadcrumbPage>{{ item.name }}</BreadcrumbPage>
                  </div>
                </BreadcrumbItem>
              </template>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div class="px-4 flex items-center gap-4">
          <NavActions />
          <Separator orientation="vertical" class="h-8" />
          <NavUser :user="user" variant="header" />
        </div>
      </header>

      <!-- Scrollable Main Content -->
      <div class="flex-1 overflow-auto flex flex-col min-h-0">
        <main class="flex-1">
          <div class="max-w-(--breakpoint-2xl) mx-auto w-full">
            <router-view />
          </div>
        </main>
      </div>
      <AppFooter v-if="!hideFooter" class="border-t bg-card/80 backdrop-blur-md" />
    </SidebarInset>
  </SidebarProvider>
</template>

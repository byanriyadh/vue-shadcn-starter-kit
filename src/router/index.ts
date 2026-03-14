import { createRouter, createWebHistory } from "vue-router";
import DashboardLayout from "@/layouts/DashboardLayout.vue";
import LoginView from "@/features/auth/pages/LoginPage.vue";
import { RolesPage } from "@/features/dashboard/roles";
import { PermissionsPage } from "@/features/dashboard/permissions";
import { UsersPage } from "@/features/dashboard/users";
import { DashboardPage } from "@/features/dashboard/home";
import { ConfigPage } from "@/features/dashboard/configs";
import ProfilePage from "@/features/dashboard/profile/ProfilePage.vue";

import { CategoryPage } from "@/features/dashboard/categories";
import { ProductPage } from "@/features/dashboard/products";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: LoginView,
    },
    {
      path: "/",
      component: DashboardLayout,
      children: [
        {
          path: "",
          name: "home",
          component: DashboardPage,
        },
        {
          path: "users",
          name: "users",
          component: UsersPage,
        },
        {
          path: "roles",
          name: "roles",
          component: RolesPage,
        },
        {
          path: "permissions",
          name: "permissions",
          component: PermissionsPage,
        },
        {
          path: "profile",
          name: "profile",
          component: ProfilePage,
        },
        {
          path: "configs",
          name: "configs",
          component: ConfigPage,
        },
        {
          path: "categories",
          name: "categories",
          component: CategoryPage,
        },
        {
          path: "products",
          name: "products",
          component: ProductPage,
        },
      ],
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundPage.vue"),
    },
  ],
});

router.beforeEach((to, _from, next) => {
  // const token = localStorage.getItem("access_token");

  // if (to.meta.requiresAuth && !token) {
  //   return next({ name: "login" });
  // }

  // if (to.name === "login" && token) {
  //   return next({ name: "home" });
  // }

  next();
});

export default router;

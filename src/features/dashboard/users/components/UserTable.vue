<script setup lang="ts">
import { h, ref } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import DataTableToolbar from "@/components/DataTableToolbar.vue";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PlusSquare,
  MinusSquare,
  User as UserIcon,
  Mail,
  Phone,
  Calendar,
} from "lucide-vue-next";

const props = defineProps<{
  data: any[];
  meta: any;
}>();

const emit = defineEmits(["changePage", "changePageSize", "updateFilters"]);

const table = ref<Table<any> | null>(null);
const roleClassMap: any = {
  ADMIN: "bg-primary/10 text-primary border-primary/20",
  USER: "bg-green-600/10 text-green-600 border-green-600/20",
};

const columns: ColumnDef<any>[] = [
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-center" }, "No"),
    cell: ({ row }) =>
      h("div", { class: "text-center font-medium" }, row.index + 1),
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "name",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Name" }),
    cell: ({ row }) => {
      const original = row.original;
      const profile = original.profile;

      const name = original.name;

      const initials = name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      return h("div", { class: "flex items-center gap-3" }, [
        h(Avatar, { class: "size-8 rounded-lg" }, () => [
          h(AvatarImage, {
            src: profile?.avatar_url ?? undefined,
            alt: name,
          }),
          h(
            AvatarFallback,
            { class: "rounded-lg text-[10px]" },
            () => initials,
          ),
        ]),
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, name),
          h(
            "span",
            { class: "text-xs text-muted-foreground mt-1" },
            profile.name ?? "-",
          ),
        ]),
      ]);
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Email" }),
    cell: ({ row }) => row.getValue("email"),
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "full_name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Full Name" }),
    cell: ({ row }) => {
      const original = row.original;
      const profile = original.profile;

      const name = profile?.full_name ?? original.name;

      return h("div", { class: "flex items-center gap-3" }, [
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, name),
        ]),
      ]);
    },
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "phone",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Phone" }),
    cell: ({ row }) => {
      const original = row.original;
      const profile = original.profile;

      const phone = profile?.phone ?? "-";

      return h("div", { class: "flex items-center gap-3" }, [
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, phone),
        ]),
      ]);
    },
  },
  {
    accessorFn: (row) => row.roles,
    id: "roles",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Roles" }),
    cell: ({ row }) => {
      const roles = row.original.roles ?? [];
      return h(
        "div",
        { class: "flex flex-wrap gap-2" },
        roles.map((role: any) =>
          h(
            "span",
            {
              class: [
                "rounded-md px-2 py-1 text-xs font-medium",
                roleClassMap[role.code] ?? "bg-gray-100 text-gray-700",
              ].join(" "),
            },
            role.code,
          ),
        ),
      );
    },
  },
  {
    accessorKey: "is_active",
    header: ({ column }) =>
      h(DataTableColumnHeader, {
        column,
        title: "Status",
        class: "justify-center",
      }),
    id: "status",
    cell: ({ row }) => {
      const isActive = row.getValue("is_active");
      return h(
        Badge,
        {
          variant: isActive ? "default" : "secondary",
          class: [
            "px-2 py-0.5 rounded-full border flex items-center gap-1.5 transition-all duration-300 m-2 text-xs",
            isActive
              ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/20 shadow-sm shadow-emerald-500/5"
              : "bg-rose-500/10 text-rose-600 border-rose-500/20 hover:bg-rose-500/20 shadow-sm shadow-rose-500/5",
          ],
        },
        () => [
          h("span", {
            class: [
              "size-1.5 rounded-full",
              isActive ? "bg-emerald-500 animate-pulse" : "bg-rose-500",
            ],
          }),
          isActive ? "Active" : "Inactive",
        ],
      );
    },
  },
  {
    accessorKey: "created_at",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Joined At" }),
    cell: ({ row }) => row.getValue("created_at"),
  },
];
</script>

<template>
  <div class="bg-card rounded-md border mt-4">
    <div
      class="p-4 border-b bg-muted/30 flex items-center justify-between"
      v-if="data && table"
    >
      <div class="flex gap-2 items-center">
        <DataTableFilters
          :filters="[
            { key: 'name', type: 'text', title: 'Name' },
            { key: 'email', type: 'text', title: 'Email' },
          ]"
          :table="table"
          @update:filters="$emit('updateFilters', $event)"
        />
        <DataTableToolbar :table="table" />
      </div>
    </div>
    <div class="p-4">
      <DataTable :columns="columns" :data="data" @update:table="table = $event">
        <template #expanded="{ row }">
          <div
            class="p-6 bg-muted/30 border-y grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <!-- Profile Details -->
            <div class="space-y-4">
              <h4
                class="text-sm font-semibold flex items-center gap-2 text-primary"
              >
                <UserIcon class="size-4" />
                Profile Details
              </h4>
              <div
                class="grid grid-cols-1 gap-3 bg-background/50 p-4 rounded-lg border border-dashed"
              >
                <div class="flex items-center gap-3 text-sm">
                  <UserIcon class="size-4 text-muted-foreground" />
                  <span class="text-muted-foreground w-20">Full Name:</span>
                  <span class="font-medium">{{
                    row.original.profile?.full_name || row.original.name
                  }}</span>
                </div>
                <div class="flex items-center gap-3 text-sm">
                  <Mail class="size-4 text-muted-foreground" />
                  <span class="text-muted-foreground w-20">Email:</span>
                  <span class="font-medium">{{ row.original.email }}</span>
                </div>
                <div class="flex items-center gap-3 text-sm">
                  <Phone class="size-4 text-muted-foreground" />
                  <span class="text-muted-foreground w-20">Phone:</span>
                  <span class="font-medium">{{
                    row.original.profile?.phone || "-"
                  }}</span>
                </div>
                <div class="flex items-center gap-3 text-sm">
                  <Calendar class="size-4 text-muted-foreground" />
                  <span class="text-muted-foreground w-20">Joined:</span>
                  <span class="font-medium">{{ row.original.created_at }}</span>
                </div>
              </div>
            </div>

            <!-- Roles Detail -->
            <div class="space-y-4">
              <h4
                class="text-sm font-semibold flex items-center gap-2 text-primary"
              >
                Assigned Roles
                <Badge
                  variant="secondary"
                  class="rounded-full px-2 py-0 h-5 text-[10px]"
                >
                  {{ row.original.roles?.length || 0 }}
                </Badge>
              </h4>
              <div
                v-if="row.original.roles?.length"
                class="flex flex-wrap gap-2"
              >
                <div
                  v-for="role in row.original.roles"
                  :key="role.id"
                  class="group"
                >
                  <Badge
                    variant="outline"
                    :class="[
                      'bg-background/80 hover:bg-background transition-colors border-dashed py-1 px-3 flex items-center gap-2',
                      roleClassMap[role.code]
                        ?.split(' ')
                        .find((c: string) => c.startsWith('border-')) ||
                        'border-muted-foreground/20',
                    ]"
                  >
                    <span class="text-xs font-semibold">{{ role.name }}</span>
                    <span class="font-mono text-[10px] opacity-70">{{
                      role.code
                    }}</span>
                  </Badge>
                </div>
              </div>
              <div
                v-else
                class="text-xs text-muted-foreground italic bg-background/50 p-3 rounded border border-dashed text-center"
              >
                This user has no roles assigned.
              </div>
            </div>
          </div>
        </template>
      </DataTable>
    </div>
    <div class="p-4 border-t bg-muted/30">
      <DataTablePagination
        :meta="meta"
        @changePage="$emit('changePage', $event)"
        @changePageSize="$emit('changePageSize', $event)"
      />
    </div>
  </div>
</template>

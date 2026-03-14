<script setup lang="ts">
import { h, ref } from "vue"
import type { ColumnDef, Table } from "@tanstack/vue-table"
import DataTable from "@/components/DataTable.vue"
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue"
import DropdownAction from "@/components/DataTableDropDown.vue"
import DataTablePagination from "@/components/DataTablePagination.vue"
import DataTableFilters from "@/components/DataTableFilters.vue"
import DataTableToolbar from "@/components/DataTableToolbar.vue"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const props = defineProps<{
  data: any[]
  meta: any
}>()

const emit = defineEmits(["edit", "delete", "changePage", "changePageSize", "updateFilters"])

const table = ref<Table<any> | null>(null)
const roleClassMap: any = {
  ADMIN: "bg-primary/10 text-primary",
  USER: "bg-green-600/10 text-green-600",
}

const columns: ColumnDef<any>[] = [
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-left pl-1 w-[20px]" }, "No"),
    cell: ({ row }) => h("div", { class: "text-left pl-1 font-medium" }, row.index + 1),
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Name" }),
    cell: ({ row }) => {
      const original = row.original
      const profile = original.profile

      const name = original.name

      const initials = name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)

      return h("div", { class: "flex items-center gap-3" }, [
        h(Avatar, { class: "size-8 rounded-lg" }, () => [
          h(AvatarImage, {
            src: profile?.avatar_url ?? undefined,
            alt: name
          }),
          h(
            AvatarFallback,
            { class: "rounded-lg text-[10px]" },
            () => initials
          )
        ]),
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, name),
          h(
            "span",
            { class: "text-xs text-muted-foreground mt-1" },
            profile.name ?? '-'
          )
        ])
      ])
    }
  },
  {
    accessorKey: "email",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Email" }),
    cell: ({ row }) => row.getValue("email"),
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "full_name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Full Name" }),
    cell: ({ row }) => {
      const original = row.original
      const profile = original.profile

      const name =
        profile?.full_name ?? original.name

      return h("div", { class: "flex items-center gap-3" }, [
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, name),
        ])
      ])
    }
  },
  {
    accessorFn: (row) => row.profile?.full_name,
    id: "phone",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Phone" }),
    cell: ({ row }) => {
      const original = row.original
      const profile = original.profile

      const phone = profile?.phone ?? '-'

      return h("div", { class: "flex items-center gap-3" }, [
        h("div", { class: "flex flex-col" }, [
          h("span", { class: "font-medium leading-none" }, phone),
        ])
      ])
    }
  },
  {
    accessorFn: (row) => row.roles,
    id: "roles",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Roles" }),
    cell: ({ row }) => {
      const roles = row.original.roles ?? []
      return h(
        "div",
        { class: "flex flex-wrap gap-2" },
        roles.map((role: any) =>
          h(
            "span",
            {
              class: [
                "rounded-md px-2 py-1 text-xs font-medium",
                roleClassMap[role.code] ?? "bg-gray-100 text-gray-700"
              ].join(" ")
            },
            role.code
          )
        )
      )
    }
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Joined At" }),
    cell: ({ row }) => row.getValue("created_at"),
  },
  {
    id: "actions",
    header: () => "Action",
    cell: ({ row }) =>
      h(DropdownAction, {
        data: { id: String(row.original.id) },
        onEdit: () => emit("edit", row.original),
        onDelete: () => emit("delete", row.original.id),
      }),
  },
]
</script>

<template>
  <div class="bg-card rounded-md border mt-4">
    <div class="p-4 border-b bg-muted/30 flex items-center justify-between" v-if="data && table">
      <div class="flex gap-2">
        <DataTableFilters :filters="[
          { key: 'name', type: 'text', title: 'Name' },
          { key: 'email', type: 'text', title: 'Email' }
        ]" :table="table" @update:filters="$emit('updateFilters', $event)" />
        <DataTableToolbar :table="table" />
      </div>
    </div>
    <div class="p-4">
      <DataTable :columns="columns" :data="data" @update:table="table = $event" />
    </div>
    <div class="p-4 border-t bg-muted/30">
      <DataTablePagination :meta="meta" @changePage="$emit('changePage', $event)"
        @changePageSize="$emit('changePageSize', $event)" />
    </div>
  </div>
</template>

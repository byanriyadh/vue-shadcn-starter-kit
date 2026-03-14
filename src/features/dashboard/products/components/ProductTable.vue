<script setup lang="ts">
import { h, ref } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import DataTableToolbar from "@/components/DataTableToolbar.vue";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const props = defineProps<{
  data: any[];
  meta: any;
}>();

const emit = defineEmits(["changePage", "changePageSize", "updateFilters"]);

const table = ref<Table<any> | null>(null);

const columns: ColumnDef<any>[] = [
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-center" }, "No"),
    cell: ({ row }) =>
      h("div", { class: "text-center font-medium" }, row.index + 1),
  },
  {
    accessorKey: "name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Product" }),
    cell: ({ row }) => {
      const imageUrl = row.original.image_url;
      const name = row.original.name;
      const code = row.original.product_code;
      return h("div", { class: "flex items-center gap-3" }, [
        h(Avatar, { class: "size-10 rounded-md border shrink-0" }, () => [
          h(AvatarImage, { src: imageUrl, alt: name, class: "object-cover" }),
          h(AvatarFallback, { class: "rounded-md" }, () =>
            name?.slice(0, 2).toUpperCase(),
          ),
        ]),
        h("div", { class: "flex flex-col min-w-0" }, [
          h("span", { class: "font-medium truncate" }, name),
          h("span", { class: "text-xs text-muted-foreground truncate" }, code),
        ]),
      ]);
    },
  },
  {
    accessorKey: "slug",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Slug" }),
    cell: ({ row }) => row.getValue("slug"),
  },
  {
    accessorKey: "price",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Price" }),
    cell: ({ row }) => row.getValue("price"),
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
      h(DataTableColumnHeader, { column, title: "Created At" }),
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at") as string);
      return date.toLocaleDateString();
    },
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
          :filters="[{ key: 'name', type: 'text', title: 'Name' }]"
          :table="table"
          @update:filters="$emit('updateFilters', $event)"
        />
        <DataTableToolbar :table="table" />
      </div>
    </div>
    <div class="p-4">
      <DataTable :columns="columns" :data="data" @update:table="table = $event">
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

<script setup lang="ts">
import { h, ref } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import DataTableToolbar from "@/components/DataTableToolbar.vue";
import { Badge } from "@/components/ui/badge";
import { computed } from "vue";

import { Button } from "@/components/ui/button";
import { Info, PlusSquare, MinusSquare } from "lucide-vue-next";

const props = defineProps<{
  data: any[];
  meta: any;
}>();

const flattenedData = computed(() => {
  if (!props.data) return [];
  // If data is already flat (e.g. from a search that might be different or older version), return as is
  // But our store now returns GroupedPermission[]
  return props.data.flatMap((group: any) =>
    (group.items || []).map((item: any) => ({
      ...item,
      group: group.group, // ensure group name is synced from backend 'group' key
    })),
  );
});

const emit = defineEmits(["changePage", "changePageSize", "updateFilters"]);

const table = ref<Table<any> | null>(null);

const columns: ColumnDef<any>[] = [
  {
    id: "expander",
    header: () => h("div", { class: "w-[30px]" }),
    cell: ({ row }) =>
      h("div", { class: "flex items-center justify-center p-0" }, [
        row.getCanExpand()
          ? h(
              Button,
              {
                variant: "ghost",
                size: "icon",
                class:
                  "size-7 rounded-md bg-primary/10 flex items-center justify-center shadow-inner border border-primary/30 text-primary",
                onClick: (e: any) => {
                  e.stopPropagation();
                  row.toggleExpanded();
                },
              },
              () => [
                row.getIsExpanded()
                  ? h(MinusSquare, { class: "size-3.5" })
                  : h(PlusSquare, { class: "size-3.5" }),
              ],
            )
          : null,
      ]),
  },
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-center" }, "No"),
    cell: ({ row }) =>
      h("div", { class: "text-center font-medium" }, row.index + 1),
  },
  {
    accessorKey: "name",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Name" }),
    cell: ({ row }) => {
      const name = row.getValue("name") as string;
      return h("div", { class: "flex items-center gap-2" }, [
        h(Info, { class: "size-4 text-primary/70" }),
        h("span", { class: "font-medium" }, name),
      ]);
    },
  },
  {
    accessorKey: "code",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Code" }),
    cell: ({ row }) =>
      h(Badge, { variant: "outline", class: "font-mono text-[10px]" }, () =>
        row.getValue("code"),
      ),
  },
  {
    accessorKey: "group",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Group" }),
    cell: ({ row }) =>
      h(
        Badge,
        { variant: "secondary", class: "text-primary border-primary/20" },
        () => row.getValue("group") || "-",
      ),
  },
  {
    accessorKey: "description",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Description" }),
    cell: ({ row }) =>
      h(
        "div",
        { class: "max-w-[300px] truncate text-muted-foreground" },
        row.getValue("description") || "-",
      ),
  },
  {
    accessorKey: "created_at",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Created At" }),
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
          :filters="[{ key: 'name', type: 'text', title: 'Name' }]"
          :table="table"
          @update:filters="$emit('updateFilters', $event)"
        />
        <DataTableToolbar :table="table" />
      </div>
    </div>

    <div class="p-4">
      <DataTable
        :columns="columns"
        :data="flattenedData"
        :defaultGrouping="['group']"
        @update:table="table = $event"
      >
        <template #expanded="{ row }">
          <div class="p-6 bg-muted/30 border-y space-y-4">
            <h4
              class="text-sm font-semibold flex items-center gap-2 text-primary"
            >
              <Info class="size-4" />
              Detailed Information
            </h4>
            <div
              class="bg-background/50 p-4 rounded-lg border border-dashed space-y-3"
            >
              <div>
                <span
                  class="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >Full Description</span
                >
                <p class="text-sm mt-1 leading-relaxed">
                  {{
                    row.original.description ||
                    "No description provided for this permission."
                  }}
                </p>
              </div>
              <div
                class="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-dashed"
              >
                <span class="flex items-center gap-1">
                  <span class="font-semibold">Code:</span>
                  {{ row.original.code }}
                </span>
                <span class="flex items-center gap-1">
                  <span class="font-semibold">Group:</span>
                  {{ row.original.group || "-" }}
                </span>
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

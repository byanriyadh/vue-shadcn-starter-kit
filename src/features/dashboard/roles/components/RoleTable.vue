<script setup lang="ts">
import { h, ref } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import DataTableToolbar from "@/components/DataTableToolbar.vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusSquare, MinusSquare, ShieldUser } from "lucide-vue-next";

const props = defineProps<{
  data: any[];
  meta: any;
}>();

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
        h(ShieldUser, { class: "size-4 text-primary/70" }),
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
    accessorKey: "description",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Description" }),
    cell: ({ row }) =>
      h(
        "div",
        { class: "max-w-[250px] truncate text-muted-foreground" },
        row.getValue("description") || "-",
      ),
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
          :filters="[{ key: 'name', type: 'text', title: 'Role Name' }]"
          :table="table"
          @update:filters="$emit('updateFilters', $event)"
        />
        <DataTableToolbar :table="table" />
      </div>
    </div>

    <div class="p-4">
      <DataTable :columns="columns" :data="data" @update:table="table = $event">
        <template #expanded="{ row }">
          <div class="p-6 bg-muted/30 border-y space-y-6">
            <div class="flex items-center justify-between">
              <h4
                class="text-sm font-semibold flex items-center gap-2 text-primary"
              >
                <ShieldUser class="size-4" />
                Assigned Permissions
                <Badge
                  variant="secondary"
                  class="rounded-full px-2 py-0 h-5 text-[10px]"
                >
                  {{ row.original.permissions?.length || 0 }}
                </Badge>
              </h4>
            </div>

            <div v-if="row.original.permissions?.length" class="space-y-6">
              <div
                v-for="(perms, groupName) in (
                  row.original.permissions || []
                ).reduce((acc: any, p: any) => {
                  const g = p.group || 'Others';
                  if (!acc[g]) acc[g] = [];
                  acc[g].push(p);
                  return acc;
                }, {})"
                :key="groupName"
                class="space-y-3"
              >
                <div class="flex items-center gap-2">
                  <div class="h-px flex-1 bg-border/60"></div>
                  <span
                    class="text-[10px] uppercase tracking-widest font-bold text-muted-foreground whitespace-nowrap bg-background px-2 py-0.5 rounded border border-border/40 shadow-sm"
                  >
                    {{ groupName }}
                  </span>
                  <div class="h-px flex-1 bg-border/60"></div>
                </div>

                <div class="flex flex-wrap gap-2 px-2">
                  <div
                    v-for="perm in perms"
                    :key="perm.id"
                    class="group relative"
                  >
                    <Badge
                      variant="outline"
                      class="bg-background/80 hover:bg-background transition-colors border-dashed py-1 pr-1.5 pl-2.5 flex items-center gap-2"
                    >
                      <span class="text-xs font-semibold">{{ perm.name }}</span>
                      <span
                        class="size-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"
                      ></span>
                      <span
                        class="font-mono text-[9px] text-muted-foreground"
                        >{{ perm.code }}</span
                      >
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-else
              class="text-xs text-muted-foreground italic bg-background/50 p-6 rounded-lg border border-dashed text-center"
            >
              No permissions assigned to this role.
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

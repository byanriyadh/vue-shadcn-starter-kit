<script setup lang="ts">
import { h, ref, reactive } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import DataTableToolbar from "@/components/DataTableToolbar.vue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusSquare, MinusSquare, Loader2, FolderTree } from "lucide-vue-next";
import { apiFetch } from "@/lib/api";

const props = defineProps<{
  data: any[];
  meta: any;
}>();

const emit = defineEmits(["changePage", "changePageSize", "updateFilters"]);

const table = ref<Table<any> | null>(null);

// Children data storage: parentId → children[]
const childrenMap = reactive<Record<string, any[]>>({});
const loadingChildren = reactive<Record<string, boolean>>({});

async function loadChildren(parentId: string) {
  if (childrenMap[parentId]) return; // already loaded
  loadingChildren[parentId] = true;
  try {
    const res = await apiFetch<any>(`/categories/${parentId}/children`);
    childrenMap[parentId] = res.data ?? [];
  } catch (e) {
    console.error("Failed to load children", e);
    childrenMap[parentId] = [];
  } finally {
    loadingChildren[parentId] = false;
  }
}

// Client-side pagination per parent
const childMeta = reactive<Record<string, { page: number; limit: number }>>({});

function getChildMeta(parentId: string) {
  if (!childMeta[parentId]) {
    childMeta[parentId] = { page: 1, limit: 10 };
  }
  return childMeta[parentId];
}

function getChildPageData(parentId: string) {
  const all = childrenMap[parentId] ?? [];
  const m = getChildMeta(parentId);
  const start = (m.page - 1) * m.limit;
  return all.slice(start, start + m.limit);
}

function getChildPaginationMeta(parentId: string) {
  const all = childrenMap[parentId] ?? [];
  const m = getChildMeta(parentId);
  const total = all.length;
  return {
    page: m.page,
    limit: m.limit,
    total,
    total_pages: Math.ceil(total / m.limit),
  };
}

function childChangePage(parentId: string, page: number) {
  getChildMeta(parentId).page = page;
}

function childChangePageSize(parentId: string, size: number) {
  const m = getChildMeta(parentId);
  m.limit = size;
  m.page = 1;
}

const childColumns: ColumnDef<any>[] = [
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-center" }, "No"),
    cell: ({ row }) =>
      h("div", { class: "text-center font-medium" }, row.index + 1),
  },
  {
    accessorKey: "name",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Name" }),
    cell: ({ row }) => row.getValue("name"),
  },
  {
    accessorKey: "slug",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Slug" }),
    cell: ({ row }) => row.getValue("slug"),
  },
  {
    accessorKey: "description",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Description" }),
    cell: ({ row }) => row.getValue("description") ?? "-",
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

const columns: ColumnDef<any>[] = [
  {
    id: "expander",
    header: () => h("div", { class: "w-[30px]" }),
    cell: ({ row }) => {
      const hasParent = row.original.parent_id;
      if (hasParent) return null; // children don't expand

      return h("div", { class: "flex items-center justify-center p-0" }, [
        h(
          Button,
          {
            variant: "ghost",
            size: "icon",
            class:
              "size-7 rounded-md bg-primary/10 flex items-center justify-center shadow-inner border border-primary/30 text-primary",
            onClick: (e: any) => {
              e.stopPropagation();
              if (!row.getIsExpanded()) {
                loadChildren(row.original.id);
              }
              row.toggleExpanded();
            },
          },
          () => [
            row.getIsExpanded()
              ? h(MinusSquare, { class: "size-3.5" })
              : h(PlusSquare, { class: "size-3.5" }),
          ],
        ),
      ]);
    },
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
        h(FolderTree, { class: "size-4 text-primary/70" }),
        h("span", { class: "font-medium" }, name),
      ]);
    },
  },
  {
    accessorKey: "slug",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Slug" }),
    cell: ({ row }) => row.getValue("slug"),
  },
  {
    accessorKey: "description",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Description" }),
    cell: ({ row }) => row.getValue("description"),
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
        <template #expanded="{ row }">
          <div class="px-6 py-4 border-y">
            <div class="flex items-center gap-2 mb-3">
              <FolderTree class="size-4 text-primary" />
              <h4 class="text-sm font-semibold text-primary">Sub-categories</h4>
              <Badge
                variant="secondary"
                class="rounded-full px-2 py-0 h-5 text-[10px]"
              >
                {{ childrenMap[row.original.id]?.length ?? "..." }}
              </Badge>
            </div>

            <!-- Loading state -->
            <div
              v-if="loadingChildren[row.original.id]"
              class="flex items-center gap-2 text-sm text-muted-foreground py-4 justify-center"
            >
              <Loader2 class="size-4 animate-spin" />
              Loading sub-categories...
            </div>

            <!-- Children table -->
            <div
              v-else-if="childrenMap[row.original.id]?.length"
              class="overflow-hidden"
            >
              <DataTable
                :columns="childColumns"
                :data="getChildPageData(row.original.id)"
              />
              <div class="p-4 border-t bg-muted/30">
                <DataTablePagination
                  :meta="getChildPaginationMeta(row.original.id)"
                  @changePage="childChangePage(row.original.id, $event)"
                  @changePageSize="childChangePageSize(row.original.id, $event)"
                />
              </div>
            </div>

            <!-- Empty state -->
            <div
              v-else
              class="text-xs text-muted-foreground italic p-3 rounded border border-dashed text-center"
            >
              No sub-categories found.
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

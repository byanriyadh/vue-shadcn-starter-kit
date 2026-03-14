<script setup lang="ts" generic="TData, TValue">
import { ref, computed, useSlots } from "vue";
import type {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  ExpandedState,
} from "@tanstack/vue-table";

import {
  FlexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  getGroupedRowModel,
  useVueTable,
} from "@tanstack/vue-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { valueUpdater } from "@/lib/utils";
import { ChevronDown, ChevronRight } from "lucide-vue-next";

const props = defineProps<{
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  defaultGrouping?: string[];
}>();

const sorting = ref<SortingState>([]);
const columnFilters = ref<ColumnFiltersState>([]);
const columnVisibility = ref<VisibilityState>({});
const expanded = ref<ExpandedState>({});
const grouping = ref<string[]>(props.defaultGrouping || []);

const table = useVueTable({
  get data() {
    return props.data;
  },
  get columns() {
    return props.columns;
  },
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getExpandedRowModel: getExpandedRowModel(),
  getGroupedRowModel: getGroupedRowModel(),
  getRowId: (row: any) => row.id || row.uuid,
  getRowCanExpand: (row) => {
    // If it's a grouped row, it can always expand if it has subRows
    if (row.getIsGrouped()) return row.subRows.length > 0;
    // If it's a data row, only allow expansion if the 'expanded' slot is present
    return !!slots.expanded;
  },
  manualPagination: true,
  onSortingChange: (updaterOrValue) => valueUpdater(updaterOrValue, sorting),
  onColumnFiltersChange: (updaterOrValue) =>
    valueUpdater(updaterOrValue, columnFilters),
  onColumnVisibilityChange: (updaterOrValue) =>
    valueUpdater(updaterOrValue, columnVisibility),
  onExpandedChange: (updaterOrValue) => valueUpdater(updaterOrValue, expanded),
  onGroupingChange: (updaterOrValue) => valueUpdater(updaterOrValue, grouping),
  state: {
    get sorting() {
      return sorting.value;
    },
    get columnFilters() {
      return columnFilters.value;
    },
    get columnVisibility() {
      return columnVisibility.value;
    },
    get expanded() {
      return expanded.value;
    },
    get grouping() {
      return grouping.value;
    },
  },
});

const slots = useSlots();
const canExpandGlobal = computed(() => !!slots.expanded);

const emit = defineEmits(["update:table"]);
emit("update:table", table);
defineExpose({ table, canExpandGlobal });
</script>

<template>
  <div class="border rounded-md relative w-full overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow
          v-for="headerGroup in table.getHeaderGroups()"
          :key="headerGroup.id"
        >
          <TableHead
            v-for="(header, i) in headerGroup.headers"
            :key="header.id"
            :class="[
              'bg-muted/80 first:rounded-tl-sm last:rounded-tr-sm p-0',
              header.column.id === 'no' || header.column.id === 'status'
                ? 'text-center w-[50px]'
                : 'px-4',
              header.column.id !== 'expander' &&
              i !== headerGroup.headers.length - 1
                ? 'border-r'
                : '',
            ]"
          >
            <div
              :class="[
                header.column.id === 'no' || header.column.id === 'status'
                  ? 'flex items-center justify-center'
                  : '',
              ]"
            >
              <FlexRender
                v-if="!header.isPlaceholder"
                :render="header.column.columnDef.header"
                :props="header.getContext()"
              />
            </div>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <template v-if="table.getRowModel().rows?.length">
          <template
            v-for="(row, index) in table.getRowModel().rows"
            :key="row.id"
          >
            <!-- Group Header Row -->
            <TableRow
              v-if="row.getIsGrouped()"
              class="font-semibold hover:bg-primary/10 cursor-pointer transition-colors border-y border-primary/20"
              @click="row.toggleExpanded()"
            >
              <TableCell
                :colspan="row.getVisibleCells().length"
                class="py-4 px-6"
              >
                <div class="flex items-center gap-4">
                  <div
                    class="size-7 rounded-sm bg-primary/20 flex items-center justify-center shadow-inner border border-primary/30"
                  >
                    <ChevronRight
                      v-if="!row.getIsExpanded()"
                      class="size-4 text-primary/70"
                    />
                    <ChevronDown v-else class="size-4 text-primary" />
                  </div>
                  <div class="flex flex-col">
                    <span
                      class="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/80 font-black leading-none mb-1"
                    >
                      {{ row.groupingColumnId }}
                    </span>
                    <span
                      class="text-base font-bold text-foreground capitalize"
                    >
                      {{
                        row.groupingColumnId
                          ? ((row.subRows?.[0] as any)?.getValue(
                              row.groupingColumnId,
                            ) ?? "Unknown Group")
                          : "Unknown Group"
                      }}
                    </span>
                  </div>
                  <div class="ml-auto flex items-center gap-3">
                    <span
                      class="text-xs text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-full"
                    >
                      {{ row.subRows.length }}
                      {{
                        row.subRows.length === 1 ? "Permission" : "Permissions"
                      }}
                    </span>
                  </div>
                </div>
              </TableCell>
            </TableRow>

            <!-- Standard Data Row (or Sub-row) -->
            <TableRow
              v-else
              :class="[
                index % 2 === 1 ? 'bg-muted/80' : '',
                'transition-all duration-300 ease-in-out hover:bg-muted/50',
              ]"
            >
              <TableCell
                v-for="(cell, i) in row.getVisibleCells()"
                :key="cell.id"
                :class="[
                  row.getParentRow() ? 'bg-muted/5' : '',
                  cell.column.id === 'no' || cell.column.id === 'status'
                    ? 'text-center w-[50px] p-0'
                    : '',
                  cell.column.id !== 'expander' &&
                  i !== row.getVisibleCells().length - 1
                    ? 'border-r'
                    : '',
                ]"
              >
                <template v-if="cell.getIsGrouped()">
                  <!-- Grouped cell usually empty in the row itself -->
                </template>
                <template v-else-if="cell.getIsPlaceholder()">
                  <!-- Placeholder for alignment -->
                </template>
                <template v-else>
                  <div
                    :class="[
                      cell.column.id === 'no' || cell.column.id === 'status'
                        ? 'flex items-center justify-center'
                        : '',
                    ]"
                  >
                    <FlexRender
                      :render="cell.column.columnDef.cell"
                      :props="cell.getContext()"
                    />
                  </div>
                </template>
              </TableCell>
            </TableRow>

            <!-- Expanded Content for Data Row -->
            <TableRow
              v-if="row.getIsExpanded() && !row.getIsGrouped()"
              class="bg-muted/20 border-y hover:bg-muted/20"
            >
              <TableCell :colspan="row.getVisibleCells().length" class="p-0">
                <slot name="expanded" :row="row">
                  <div
                    class="p-4 text-xs font-mono text-muted-foreground whitespace-pre-wrap leading-relaxed bg-background/50"
                  >
                    {{ JSON.stringify(row.original, null, 2) }}
                  </div>
                </slot>
              </TableCell>
            </TableRow>
          </template>
        </template>
        <template v-else>
          <TableRow>
            <TableCell :colspan="columns.length" class="h-24 text-center">
              No results.
            </TableCell>
          </TableRow>
        </template>
      </TableBody>
    </Table>
  </div>
</template>

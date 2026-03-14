<script setup lang="ts">
import type { Table } from "@tanstack/vue-table";
import type { Component } from "vue";
import { reactive } from "vue";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-vue-next";
import DataTableFacetedFilter from "./DataTableFacetedFilter.vue";

const props = defineProps<{
  table: Table<any>;
  filters: {
    key: string;
    type: "text" | "select" | "date";
    title?: string;
    options?: {
      label: string;
      value: string;
      icon?: Component;
    }[];
  }[];
}>();

const emit = defineEmits<{
  (e: "update:filters", value: Record<string, any>): void;
  (e: "update:optionSearch", value: { key: string; value: any }): void;
  (e: "update:selected", value: { key: string; value: any }): void;
}>();

const filterState = reactive<Record<string, any>>({});

function updateFilter(key: string, value: any) {
  filterState[key] = value;
  props.table.getColumn(key)?.setFilterValue(value);
  emit("update:filters", { ...filterState });
}

function updateOptionSearch(key: string, value: any) {
  emit("update:optionSearch", { key, value });
}

function updateSelected(key: string, _value: any) {
  const column = props.table.getColumn(key);
  if (column) {
    const val = column.getFilterValue();
    filterState[key] = val;
    emit("update:filters", { ...filterState });
  }
}
</script>

<template>
  <div class="w-full">
    <!-- Unified Row 1: Search, Status, and View Toggle -->
    <div class="flex items-center justify-between w-full h-10 gap-x-4">
      <div class="flex items-center gap-2">
        <template
          v-for="filter in props.filters.filter(
            (f) => f.type === 'text' || f.key === 'status',
          )"
          :key="filter.key"
        >
          <!-- Text Search Filter -->
          <div
            v-if="filter.type === 'text'"
            class="relative w-full max-w-md group h-10 flex items-center"
          >
            <Search
              class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors z-20"
            />
            <Input
              class="pl-9 pr-12 focus-visible:ring-primary/20 transition-all border-muted-foreground/20 rounded-md w-full bg-background relative z-10"
              :placeholder="`Search ${filter.title ?? filter.key}...`"
              :model-value="filterState[filter.key] ?? ''"
              @update:model-value="(val: any) => updateFilter(filter.key, val)"
            />
            <button
              v-if="filterState[filter.key]"
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-foreground transition-colors p-0.5 rounded-full hover:bg-muted z-20"
              @click="updateFilter(filter.key, null)"
            >
              <X class="h-3.5 w-3.5" />
            </button>
          </div>

          <!-- Status / Primary Select Filter -->
          <div
            v-else-if="filter.type === 'select'"
            class="min-w-[170px] h-10 flex items-center"
          >
            <DataTableFacetedFilter
              class="h-10 w-full bg-background border-muted-foreground/20 hover:bg-muted/50 transition-colors rounded-lg"
              :title="filter.title ?? filter.key"
              :options="filter.options"
              @update:search="(val: any) => updateOptionSearch(filter.key, val)"
              @update:selected="(val: any) => updateSelected(filter.key, val)"
            />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Table } from "@tanstack/vue-table";
import { Button } from "@/components/ui/button";
import { Funnel } from "lucide-vue-next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
interface DataTableToolbarProps {
  table: Table<any>;
}

defineProps<DataTableToolbarProps>();
</script>
<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" class="ml-auto">
        <Funnel class="" />
        View
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuCheckboxItem
        v-for="column in table
          .getAllColumns()
          .filter((column) => column.getCanHide())"
        :key="column.id"
        class="capitalize"
        :modelValue="column.getIsVisible()"
        @update:modelValue="
          (value: boolean) => {
            column.toggleVisibility(!!value);
          }
        "
      >
        {{ column.id }}
      </DropdownMenuCheckboxItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

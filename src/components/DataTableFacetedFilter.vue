<script setup lang="ts">
import type { Column } from "@tanstack/vue-table";
import type { Component } from "vue";
import { computed, ref, watch } from "vue";
import { Check, Plus } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";

interface DataTableFacetedFilter {
  column?: Column<any, any>;
  title?: string;
  options?: {
    label: string;
    value: string;
    icon?: Component;
  }[];
  class?: string;
}

const emit = defineEmits<{
  (e: "update:search", value: Record<string, any>): void;
  (e: "update:selected", value: Record<string, any>): void;
}>();

const props = defineProps<DataTableFacetedFilter>();

const facets = computed(() => props.column?.getFacetedUniqueValues());
const selectedValues = ref<Set<string>>(
  new Set(props.column?.getFilterValue() as string[]),
);

watch(
  () => props.column?.getFilterValue(),
  (val: any) => {
    selectedValues.value = new Set(Array.isArray(val) ? val : []);
  },
  { immediate: true },
);

function updateFilter(value: any) {
  emit("update:search", value);
}
function updateSelected(value: any) {
  emit("update:selected", value);
}
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button variant="outline" :class="cn('', props.class)">
        <Plus class="mr-2 h-3.5 w-3.5 opacity-60" />
        <span class="font-medium">{{ title }}</span>
        <template v-if="selectedValues.size > 0">
          <Separator orientation="vertical" class="mx-2 h-4" />
          <Badge
            variant="secondary"
            class="rounded-sm px-1 font-normal lg:hidden bg-primary/10 text-primary border-none"
          >
            {{ selectedValues.size }}
          </Badge>
          <div class="hidden space-x-1 lg:flex">
            <Badge
              v-if="selectedValues.size > 2"
              variant="secondary"
              class="rounded-sm px-1 font-normal bg-primary/10 text-primary border-none"
            >
              {{ selectedValues.size }} selected
            </Badge>

            <template v-else>
              <Badge
                v-for="option in (options ?? []).filter((option) =>
                  selectedValues.has(option.value),
                )"
                :key="option.value"
                variant="secondary"
                class="rounded-sm px-1 font-normal bg-primary/10 text-primary border-none"
              >
                {{ option.label }}
              </Badge>
            </template>
          </div>
        </template>
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-[200px] p-0" align="start">
      <Command>
        <CommandInput
          :placeholder="title"
          @update:model-value="(val: any) => updateFilter(val)"
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup>
            <CommandItem
              v-for="option in options"
              :key="option.value"
              :value="option"
              @select="
                () => {
                  updateSelected(option);
                  const isSelected = selectedValues.has(option.value);
                  if (isSelected) {
                    selectedValues.delete(option.value);
                  } else {
                    selectedValues.add(option.value);
                  }
                  const filterValues = Array.from(selectedValues);
                  column?.setFilterValue(
                    filterValues.length ? filterValues : undefined,
                  );
                }
              "
              class="hover:bg-accent"
            >
              <div
                :class="
                  cn(
                    'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                    selectedValues.has(option.value)
                      ? 'bg-primary text-primary-foreground'
                      : 'opacity-50 [&_svg]:invisible',
                  )
                "
              >
                <Check :class="cn('h-4 w-4')" />
              </div>
              <component
                :is="option.icon"
                v-if="option.icon"
                class="mr-2 h-4 w-4 text-muted-foreground"
              />
              <span>{{ option.label }}</span>
              <span
                v-if="facets?.get(option.value)"
                class="ml-auto flex h-4 w-4 items-center justify-center font-mono text-xs"
              >
                {{ facets.get(option.value) }}
              </span>
            </CommandItem>
          </CommandGroup>

          <template v-if="selectedValues.size > 0">
            <CommandSeparator />
            <CommandGroup>
              <CommandItem
                :value="{ label: 'Clear filters' }"
                class="justify-center text-center"
                @select="column?.setFilterValue(undefined)"
              >
                Clear filters
              </CommandItem>
            </CommandGroup>
          </template>
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover>
</template>

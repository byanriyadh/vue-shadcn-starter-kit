<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { computed, ref, nextTick } from "vue";

const props = defineProps<{ meta: any }>();

const emit = defineEmits<{
  changePage: [page: number];
  changePageSize: [size: number];
}>();

// Ellipsis jump-to-page input state
const jumpInputVisible = ref(false);
const jumpInputValue = ref("");
const jumpInputRef = ref<HTMLInputElement | null>(null);

const visiblePages = computed(() => {
  const total = props.meta.total_pages;
  const current = props.meta.page;

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }

  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, "...", current - 1, current, current + 1, "...", total];
});

function goToPage(page: number) {
  if (typeof page !== "number") return;
  emit("changePage", Math.min(Math.max(page, 1), props.meta.total_pages));
}

function updatePageSize(size: number) {
  emit("changePageSize", size);
}

async function openJumpInput() {
  jumpInputValue.value = "";
  jumpInputVisible.value = true;
  await nextTick();
  jumpInputRef.value?.focus();
}

function submitJump() {
  const page = parseInt(jumpInputValue.value, 10);
  if (!isNaN(page) && page >= 1 && page <= props.meta.total_pages) {
    goToPage(page);
  }
  jumpInputVisible.value = false;
}
</script>

<template>
  <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
    <!-- Selection count -->
    <div class="hidden sm:block flex-1 text-sm text-muted-foreground"></div>

    <div
      class="flex flex-col sm:flex-row items-center gap-4 sm:space-x-6 lg:space-x-8"
    >
      <!-- Page Size Select -->
      <div class="flex items-center space-x-2">
        <p class="text-sm font-medium whitespace-nowrap">Rows per page</p>
        <Select
          :model-value="`${props.meta?.limit}`"
          @update:model-value="(v) => updatePageSize(Number(v))"
        >
          <SelectTrigger class="h-8 w-[70px] cursor-pointer">
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top">
            <SelectItem
              v-for="size in [10, 20, 30, 40, 50]"
              :key="size"
              :value="`${size}`"
              class="cursor-pointer"
            >
              {{ size }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <!-- Page Count -->
      <div
        class="flex items-center justify-center text-sm font-medium whitespace-nowrap min-w-[100px]"
      >
        Page {{ props.meta.page }} of {{ props.meta.total_pages }}
      </div>

      <!-- Pagination Buttons -->
      <div class="flex items-center space-x-1 sm:space-x-2">
        <Button
          variant="outline"
          class="hidden h-8 w-8 p-0 lg:flex"
          :disabled="props.meta.page === 1"
          @click="goToPage(1)"
        >
          <ChevronsLeft class="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          class="h-8 w-8 p-0"
          :disabled="props.meta.page === 1"
          @click="goToPage(props.meta.page - 1)"
        >
          <ChevronLeft class="h-4 w-4" />
        </Button>

        <div class="flex items-center gap-1">
          <template v-for="(p, index) in visiblePages" :key="index">
            <!-- Ellipsis: clickable to open jump input -->
            <button
              v-if="p === '...'"
              class="h-7 w-7 sm:h-8 sm:w-8 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer rounded-md hover:bg-muted/50 transition-colors text-sm"
              @click="openJumpInput"
              title="Jump to page"
            >
              ···
            </button>
            <!-- Normal page button -->
            <Button
              v-else
              variant="outline"
              :class="[
                'h-7 w-7 sm:h-8 sm:w-8 p-0',
                p === props.meta.page
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/30',
              ]"
              @click="goToPage(p as number)"
            >
              {{ p }}
            </Button>
          </template>
        </div>

        <!-- Jump-to-page input (overlays when active) -->
        <div v-if="jumpInputVisible" class="flex items-center gap-1">
          <Input
            ref="jumpInputRef"
            v-model="jumpInputValue"
            type="number"
            :min="1"
            :max="props.meta.total_pages"
            :placeholder="`1-${props.meta.total_pages}`"
            class="h-8 w-24 text-center text-sm"
            @keydown.enter="submitJump"
            @keydown.escape="jumpInputVisible = false"
            @blur="submitJump"
          />
        </div>

        <Button
          variant="outline"
          class="h-8 w-8 p-0"
          :disabled="props.meta.page >= props.meta.total_pages"
          @click="goToPage(props.meta.page + 1)"
        >
          <ChevronRight class="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          class="hidden h-8 w-8 p-0 lg:flex"
          :disabled="props.meta.page >= props.meta.total_pages"
          @click="goToPage(props.meta.total_pages)"
        >
          <ChevronsRight class="h-4 w-4" />
        </Button>
      </div>
    </div>
  </div>
</template>

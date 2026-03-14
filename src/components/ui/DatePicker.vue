<script setup lang="ts">
import { ref, watch } from "vue";
import {
  DateFormatter,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { CalendarIcon } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const props = defineProps<{
  modelValue?: string;
  placeholder?: string;
  class?: string;
}>();

const emit = defineEmits(["update:modelValue"]);

const df = new DateFormatter("en-US", {
  dateStyle: "long",
});

const date = ref<any>();
const isOpen = ref(false);

// Sync internal date ref with modelValue
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      try {
        const valStr = String(val);
        const dateStr = valStr.split("T")[0];
        if (dateStr) {
          date.value = parseDate(dateStr);
        }
      } catch (e) {
        console.error("Invalid date", val);
        date.value = undefined;
      }
    } else {
      date.value = undefined;
    }
  },
  { immediate: true },
);

function handleDateSelect(val: any) {
  date.value = val;
  if (val) {
    emit(
      "update:modelValue",
      val.toDate(getLocalTimeZone()).toISOString().split("T")[0],
    );
  } else {
    emit("update:modelValue", "");
  }
  isOpen.value = false;
}
</script>

<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        :class="
          cn(
            'w-full justify-start text-left font-normal',
            !date && 'text-muted-foreground',
            props.class,
          )
        "
      >
        <CalendarIcon class="mr-2 size-4" />
        {{
          date
            ? df.format(date.toDate(getLocalTimeZone()))
            : props.placeholder || "Pick a date"
        }}
      </Button>
    </PopoverTrigger>

    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        v-model="date"
        initial-focus
        @update:model-value="handleDateSelect"
      />
    </PopoverContent>
  </Popover>
</template>

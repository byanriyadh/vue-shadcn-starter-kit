<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import Button from "@/components/ui/button/Button.vue";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-vue-next";
import {
  DateFormatter,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { cn } from "@/lib/utils";
import { ref, onMounted, watch } from "vue";
import { apiFetch } from "@/lib/api";

const open = defineModel<boolean>("open");

const props = defineProps<{
  loading: boolean;
  editingId: string | null;
  form: any;
}>();

const emit = defineEmits(["submit", "update:form"]);

const df = new DateFormatter("en-US", {
  dateStyle: "long",
});

const orderDateValue = ref();
const shipDateValue = ref();
const isOrderDatePopoverOpen = ref(false);
const isShipDatePopoverOpen = ref(false);

// Sync internal date refs with form values
watch(
  () => props.form.order_date,
  (val) => {
    if (val) {
      try {
        orderDateValue.value = parseDate(val.split("T")[0]);
      } catch (e) {
        console.error("Invalid order_date", val);
      }
    } else {
      orderDateValue.value = undefined;
    }
  },
  { immediate: true },
);

watch(
  () => props.form.ship_date,
  (val) => {
    if (val) {
      try {
        shipDateValue.value = parseDate(val.split("T")[0]);
      } catch (e) {
        console.error("Invalid ship_date", val);
      }
    } else {
      shipDateValue.value = undefined;
    }
  },
  { immediate: true },
);

// Options for selects
const customers = ref<any[]>([]);
const shipModes = ref<any[]>([]);
const cities = ref<any[]>([]);

async function fetchOptions() {
  try {
    const [custRes, shipRes, cityRes] = await Promise.all([
      apiFetch<any>("/customers?limit=100"),
      apiFetch<any>("/ship-modes?limit=100"),
      apiFetch<any>("/cities?limit=1000"),
    ]);
    customers.value = custRes.data || [];
    shipModes.value = shipRes.data || [];
    cities.value = cityRes.data || [];
  } catch (error) {
    console.error("Failed to fetch options", error);
  }
}

onMounted(() => {
  fetchOptions();
});

function handleOrderDateSelect(val: any) {
  orderDateValue.value = val;
  updateF("order_date", val.toDate(getLocalTimeZone()).toISOString());
  isOrderDatePopoverOpen.value = false;
}

function handleShipDateSelect(val: any) {
  shipDateValue.value = val;
  updateF("ship_date", val.toDate(getLocalTimeZone()).toISOString());
  isShipDatePopoverOpen.value = false;
}

function updateF(key: string, value: any) {
  emit("update:form", { ...props.form, [key]: value });
}
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update Order" : "Create Order" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')" class="mt-4">
        <FieldGroup>
          <FieldSet>
            <div class="grid grid-cols-2 gap-4">
              <Field class="col-span-2">
                <FieldLabel>Order Code</FieldLabel>
                <Input
                  :type="'text'"
                  :model-value="form.order_code"
                  @update:model-value="updateF('order_code', $event)"
                  placeholder="e.g. CA-2016-152156"
                />
              </Field>

              <Field>
                <FieldLabel>Customer</FieldLabel>
                <Select
                  :model-value="form.customer_id"
                  @update:model-value="updateF('customer_id', $event)"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Customer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem
                        v-for="c in customers"
                        :key="c.id"
                        :value="c.id"
                      >
                        {{ c.name }}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Ship Mode</FieldLabel>
                <Select
                  :model-value="form.ship_mode_id"
                  @update:model-value="updateF('ship_mode_id', $event)"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Ship Mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem
                        v-for="s in shipModes"
                        :key="s.id"
                        :value="s.id"
                      >
                        {{ s.name }}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>City</FieldLabel>
                <Select
                  :model-value="form.city_id"
                  @update:model-value="updateF('city_id', $event)"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem v-for="c in cities" :key="c.id" :value="c.id">
                        {{ c.name }}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Status</FieldLabel>
                <Select
                  :model-value="form.status"
                  @update:model-value="updateF('status', $event)"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>Order Date</FieldLabel>
                <Popover v-model:open="isOrderDatePopoverOpen">
                  <PopoverTrigger as-child>
                    <Button
                      variant="outline"
                      :class="
                        cn(
                          'w-full justify-start text-left font-normal',
                          !orderDateValue && 'text-muted-foreground',
                        )
                      "
                    >
                      <CalendarIcon class="mr-2 h-4 w-4" />
                      {{
                        orderDateValue
                          ? df.format(orderDateValue.toDate(getLocalTimeZone()))
                          : "Pick a date"
                      }}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent class="w-auto p-0" align="start">
                    <Calendar
                      v-model="orderDateValue"
                      initial-focus
                      @update:model-value="handleOrderDateSelect"
                    />
                  </PopoverContent>
                </Popover>
              </Field>

              <Field>
                <FieldLabel>Ship Date</FieldLabel>
                <Popover v-model:open="isShipDatePopoverOpen">
                  <PopoverTrigger as-child>
                    <Button
                      variant="outline"
                      :class="
                        cn(
                          'w-full justify-start text-left font-normal',
                          !shipDateValue && 'text-muted-foreground',
                        )
                      "
                    >
                      <CalendarIcon class="mr-2 h-4 w-4" />
                      {{
                        shipDateValue
                          ? df.format(shipDateValue.toDate(getLocalTimeZone()))
                          : "Pick a date"
                      }}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent class="w-auto p-0" align="start">
                    <Calendar
                      v-model="shipDateValue"
                      initial-focus
                      @update:model-value="handleShipDateSelect"
                    />
                  </PopoverContent>
                </Popover>
              </Field>

              <Field class="col-span-2">
                <FieldLabel>Notes</FieldLabel>
                <textarea
                  class="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  :value="form.notes"
                  @input="
                    updateF(
                      'notes',
                      ($event.target as HTMLTextAreaElement).value,
                    )
                  "
                  placeholder="Additional order notes..."
                ></textarea>
              </Field>
            </div>
          </FieldSet>

          <div
            class="flex justify-end gap-3 mt-6 pt-4 border-t sticky bottom-0 bg-background"
          >
            <AlertDialogCancel as-child>
              <Button variant="outline">Cancel</Button>
            </AlertDialogCancel>
            <Button type="submit" :disabled="loading" class="min-w-[100px]">
              {{ loading ? "Saving..." : "Submit" }}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </AlertDialogContent>
  </AlertDialog>
</template>

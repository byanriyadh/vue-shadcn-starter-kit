<script setup lang="ts">
import { h, ref, reactive } from "vue";
import type { ColumnDef, Table } from "@tanstack/vue-table";
import DataTable from "@/components/DataTable.vue";
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue";
import DataTablePagination from "@/components/DataTablePagination.vue";
import DataTableFilters from "@/components/DataTableFilters.vue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusSquare, MinusSquare, Loader2, Package } from "lucide-vue-next";
import { apiFetch } from "@/lib/api";

const props = defineProps<{
  data: any[];
  meta: any;
  countries: any[];
  regions: any[];
  states: any[];
  cities: any[];
}>();

const emit = defineEmits(["changePage", "changePageSize", "updateFilters"]);

const table = ref<Table<any> | null>(null);

// -- Data Storage & Loading --
const orderItemsMap = reactive<Record<string, any[]>>({});
const loadingOrderItems = reactive<Record<string, boolean>>({});

// -- Pagination State for nested items --
const itemsMeta = reactive<Record<string, { page: number; limit: number }>>({});

// -- Load Functions --
async function loadOrderItems(orderId: string) {
  if (orderItemsMap[orderId]) return;
  loadingOrderItems[orderId] = true;
  try {
    const res = await apiFetch<any>(`/orders/${orderId}`);
    // The API returns { order: ..., items: [...] }
    orderItemsMap[orderId] = res.items ?? [];
  } catch (e) {
    console.error(e);
    orderItemsMap[orderId] = [];
  } finally {
    loadingOrderItems[orderId] = false;
  }
}

// -- Pagination Helpers --
function getMeta(id: string) {
  if (!itemsMeta[id]) itemsMeta[id] = { page: 1, limit: 10 };
  return itemsMeta[id];
}

function getPageData(orderId: string) {
  const all = orderItemsMap[orderId] ?? [];
  const m = getMeta(orderId);
  const start = (m.page - 1) * m.limit;
  return all.slice(start, start + m.limit);
}

function getPaginationMeta(orderId: string) {
  const all = orderItemsMap[orderId] ?? [];
  const m = getMeta(orderId);
  const total = all.length;
  return {
    page: m.page,
    limit: m.limit,
    total,
    total_pages: Math.ceil(total / m.limit),
  };
}

function changeChildPage(orderId: string, page: number) {
  getMeta(orderId).page = page;
}

function changeChildPageSize(orderId: string, size: number) {
  const m = getMeta(orderId);
  m.limit = size;
  m.page = 1;
}

// -- Column Definitions --
const noCol = {
  accessorKey: "no",
  header: () => h("div", { class: "text-left pl-1 w-[20px]" }, "No"),
  cell: ({ row }: any) =>
    h("div", { class: "text-left pl-1 font-medium" }, row.index + 1),
};

const createdCol = {
  accessorKey: "created_at",
  header: ({ column }: any) =>
    h(DataTableColumnHeader, { column, title: "Created At" }),
  cell: ({ row }: any) => {
    const date = new Date(row.getValue("created_at") as string);
    return date.toLocaleDateString();
  },
};

const orderColumns: ColumnDef<any>[] = [
  {
    id: "expander",
    header: () => h("div", { class: "w-[30px]" }),
    cell: ({ row }: any) => {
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
                loadOrderItems(row.original.id);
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
  noCol,
  {
    accessorKey: "order_code",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Order Code" }),
    cell: ({ row }) =>
      h("span", { class: "font-bold" }, row.getValue("order_code")),
  },
  {
    accessorKey: "customer_name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Customer" }),
    cell: ({ row }) => row.getValue("customer_name"),
  },
  {
    accessorKey: "order_date",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Order Date" }),
    cell: ({ row }) => {
      const date = new Date(row.getValue("order_date") as string);
      return date.toLocaleDateString();
    },
  },
  {
    accessorKey: "ship_mode_name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Ship Mode" }),
    cell: ({ row }) => row.getValue("ship_mode_name"),
  },
  {
    accessorKey: "city_name",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "City" }),
    cell: ({ row }) => row.getValue("city_name"),
  },
  {
    accessorKey: "status",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Status" }),
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      let variant = "secondary";
      if (status === "delivered") variant = "default";
      if (status === "cancelled") variant = "destructive";
      return h(Badge, { variant: variant as any }, () => status);
    },
  },
  createdCol,
];

const itemColumns: ColumnDef<any>[] = [
  noCol,
  {
    accessorKey: "product_name",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Product" }),
    cell: ({ row }) =>
      h("div", { class: "flex flex-col min-w-[200px]" }, [
        h("span", { class: "font-medium" }, row.getValue("product_name")),
        h(
          "span",
          { class: "text-xs text-muted-foreground" },
          row.original.product_code,
        ),
      ]),
  },
  {
    accessorKey: "quantity",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Qty" }),
    cell: ({ row }) => row.getValue("quantity"),
  },
  {
    accessorKey: "unit_price",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Unit Price" }),
    cell: ({ row }) => `$${Number(row.getValue("unit_price")).toFixed(2)}`,
  },
  {
    accessorKey: "subtotal",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Subtotal" }),
    cell: ({ row }) => `$${Number(row.getValue("subtotal")).toFixed(2)}`,
  },
  {
    id: "discount",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Discount" }),
    cell: ({ row }) => {
      const pct = Number(row.original.discount_percent);
      const amt = Number(row.original.discount_amount);
      if (amt === 0) return "-";
      return h("div", { class: "flex flex-col text-xs text-red-500" }, [
        h("span", `-${amt.toFixed(2)}`),
        h("span", { class: "opacity-70" }, `(${pct}%)`),
      ]);
    },
  },
  {
    id: "tax",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Tax" }),
    cell: ({ row }) => {
      const pct = Number(row.original.tax_percent);
      const amt = Number(row.original.tax_amount);
      if (amt === 0) return "-";
      return h("div", { class: "flex flex-col text-xs text-blue-500" }, [
        h("span", `+${amt.toFixed(2)}`),
        h("span", { class: "opacity-70" }, `(${pct}%)`),
      ]);
    },
  },
  {
    accessorKey: "total",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Total" }),
    cell: ({ row }) =>
      h(
        "span",
        { class: "font-semibold" },
        `$${Number(row.getValue("total")).toFixed(2)}`,
      ),
  },
  {
    accessorKey: "status",
    header: ({ column }) =>
      h(DataTableColumnHeader, { column, title: "Status" }),
    cell: ({ row }) =>
      h(Badge, { variant: "outline" }, () => row.getValue("status")),
  },
];
</script>

<template>
  <div class="bg-card rounded-md border mt-4">
    <div class="p-4 border-b bg-muted/30 w-full" v-if="data && table">
      <DataTableFilters
        :filters="[
          { key: 'order_code', type: 'text', title: 'Order Code' },
          {
            key: 'status',
            type: 'select',
            title: 'Status',
            options: [
              { label: 'Pending', value: 'pending' },
              { label: 'Processing', value: 'processing' },
              { label: 'Shipped', value: 'shipped' },
              { label: 'Delivered', value: 'delivered' },
              { label: 'Cancelled', value: 'cancelled' },
            ],
          },
          {
            key: 'region_id',
            type: 'select',
            title: 'Region',
            options: props.regions.map((r: any) => ({
              label: r.name,
              value: r.id,
            })),
          },
          {
            key: 'country_id',
            type: 'select',
            title: 'Country',
            options: props.countries.map((c: any) => ({
              label: c.name,
              value: c.id,
            })),
          },
          {
            key: 'state_id',
            type: 'select',
            title: 'State',
            options: props.states.map((s: any) => ({
              label: s.name,
              value: s.id,
            })),
          },
          {
            key: 'city_id',
            type: 'select',
            title: 'City',
            options: props.cities.map((c: any) => ({
              label: c.name,
              value: c.id,
            })),
          },
          { key: 'start_date', type: 'date', title: 'Start Date' },
          { key: 'end_date', type: 'date', title: 'End Date' },
        ]"
        :table="table"
        @update:filters="$emit('updateFilters', $event)"
      />
    </div>

    <div class="p-4">
      <DataTable
        :columns="orderColumns"
        :data="data"
        @update:table="table = $event"
      >
        <!-- Level 2: Order Items -->
        <template #expanded="{ row: orderRow }">
          <div
            class="px-6 py-4 border-y border-l-4 border-l-primary/40 bg-muted/10"
          >
            <!-- Order Summary / Shipping Details -->
            <div
              class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 p-4 rounded-lg bg-background/50 border shadow-sm text-sm"
            >
              <div class="flex flex-col gap-1.5">
                <span
                  class="text-[10px] uppercase tracking-wider font-bold text-muted-foreground"
                  >Shipping Information</span
                >
                <div class="flex items-center gap-2">
                  <span class="text-muted-foreground">Ship Date:</span>
                  <span class="font-medium">{{
                    orderRow.original.ship_date
                      ? new Date(
                          orderRow.original.ship_date,
                        ).toLocaleDateString()
                      : "-"
                  }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-muted-foreground">Ship Mode:</span>
                  <span class="font-medium">{{
                    orderRow.original.ship_mode_name
                  }}</span>
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <span
                  class="text-[10px] uppercase tracking-wider font-bold text-muted-foreground"
                  >Location</span
                >
                <div class="flex items-center gap-2">
                  <span class="text-muted-foreground">City:</span>
                  <span class="font-medium">{{
                    orderRow.original.city_name
                  }}</span>
                </div>
              </div>

              <div class="flex flex-col gap-1.5 min-w-0">
                <span
                  class="text-[10px] uppercase tracking-wider font-bold text-muted-foreground"
                  >Notes</span
                >
                <p
                  class="text-xs italic text-muted-foreground leading-relaxed truncate-2-lines"
                >
                  {{
                    orderRow.original.notes ||
                    "No additional notes provided for this order."
                  }}
                </p>
                <p
                  v-if="orderRow.original.status_reason"
                  class="text-xs text-destructive mt-1"
                >
                  Reason: {{ orderRow.original.status_reason }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-2 mb-3">
              <Package class="size-4 text-primary" />
              <h4 class="text-sm font-semibold text-primary">Order Items</h4>
              <Badge
                variant="secondary"
                class="rounded-full px-2 py-0 h-5 text-[10px]"
              >
                {{ orderItemsMap[orderRow.original.id]?.length ?? "..." }}
              </Badge>
            </div>

            <div
              v-if="loadingOrderItems[orderRow.original.id]"
              class="flex items-center gap-2 text-sm text-muted-foreground py-4 justify-center"
            >
              <Loader2 class="size-4 animate-spin" />
              Loading items...
            </div>

            <div
              v-else-if="orderItemsMap[orderRow.original.id]?.length"
              class="overflow-hidden bg-background rounded-md border shadow-sm"
            >
              <DataTable
                :columns="itemColumns"
                :data="getPageData(orderRow.original.id)"
              />

              <div class="p-2 border-t bg-muted/10">
                <DataTablePagination
                  :meta="getPaginationMeta(orderRow.original.id)"
                  @changePage="changeChildPage(orderRow.original.id, $event)"
                  @changePageSize="
                    changeChildPageSize(orderRow.original.id, $event)
                  "
                />
              </div>
            </div>

            <div
              v-else
              class="text-xs text-muted-foreground italic p-3 rounded border border-dashed text-center"
            >
              No items found for this order.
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

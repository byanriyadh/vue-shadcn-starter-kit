const fs = require("fs");
const path = require("path");

const entities = [
  {
    name: "Category",
    plural: "Categories",
    endpoint: "categories",
    folder: "categories",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "description", label: "Description", type: "text" },
    ],
  },
  {
    name: "Product",
    plural: "Products",
    endpoint: "products",
    folder: "products",
    fields: [
      { name: "product_code", label: "Product Code", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "price", label: "Price", type: "number" },
    ],
  },
  {
    name: "Segment",
    plural: "Segments",
    endpoint: "segments",
    folder: "segments",
    fields: [{ name: "name", label: "Name", type: "text" }],
  },
  {
    name: "ShipMode",
    plural: "Ship Modes",
    endpoint: "ship-modes",
    folder: "ship-modes",
    fields: [{ name: "name", label: "Name", type: "text" }],
  },
  {
    name: "Country",
    plural: "Countries",
    endpoint: "countries",
    folder: "countries",
    fields: [{ name: "name", label: "Name", type: "text" }],
  },
  {
    name: "Region",
    plural: "Regions",
    endpoint: "regions",
    folder: "regions",
    fields: [{ name: "name", label: "Name", type: "text" }],
  },
  {
    name: "State",
    plural: "States",
    endpoint: "states",
    folder: "states",
    fields: [{ name: "name", label: "Name", type: "text" }],
  },
  {
    name: "City",
    plural: "Cities",
    endpoint: "cities",
    folder: "cities",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "postal_code", label: "Postal Code", type: "text" },
    ],
  },
  {
    name: "Customer",
    plural: "Customers",
    endpoint: "customers",
    folder: "customers",
    fields: [
      { name: "customer_code", label: "Customer Code", type: "text" },
      { name: "name", label: "Name", type: "text" },
      { name: "gender", label: "Gender", type: "text" },
    ],
  },
];

const basePath = path.join(__dirname, "src", "features", "dashboard");

entities.forEach((entity) => {
  const entityDir = path.join(basePath, entity.folder);
  const componentsDir = path.join(entityDir, "components");
  const composablesDir = path.join(entityDir, "composables");
  const pagesDir = path.join(entityDir, "pages");
  const storesDir = path.join(entityDir, "stores");

  [entityDir, componentsDir, composablesDir, pagesDir, storesDir].forEach(
    (dir) => {
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    },
  );

  const lowerName = entity.name.toLowerCase();
  const lowernameInitial =
    lowerName.charAt(0).toUpperCase() + lowerName.slice(1);
  const storeName = `use${entity.name}Store`;
  const composableName = `use${entity.name}`;

  // 1. Store
  const storeContent = `import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface ${entity.name} {
  id: string
${entity.fields.map((f) => `  ${f.name}: any`).join("\n")}
  created_at?: string
}

export const ${storeName} = defineStore('${entity.endpoint}', () => {
  const service = useResourceService('${entity.endpoint}')
  
  const dataList = ref<${entity.name}[]>([])
  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  })
  const loading = ref(false)
  const filters = ref<Record<string, any>>({})
  const search = ref('')

  const fetchData = async () => {
    loading.value = true
    try {
      const params = {
        page: meta.value.page,
        limit: meta.value.limit,
        search: search.value,
        ...filters.value
      }
      const res = await service.get(params)
      dataList.value = res.data ?? []
      
      const responseMeta = res.meta || {}
      meta.value = {
        ...meta.value,
        ...responseMeta,
        total: responseMeta.total ?? dataList.value.length,
        total_pages: responseMeta.total_pages ?? Math.ceil((responseMeta.total ?? dataList.value.length) / meta.value.limit)
      }
    } catch (error) {
      console.error('Failed to fetch', error)
    } finally {
      loading.value = false
    }
  }

  const setPage = (page: number) => {
    meta.value.page = page
    fetchData()
  }

  const setFilters = (newFilters: Record<string, any>) => {
    filters.value = newFilters
    meta.value.page = 1
    fetchData()
  }
  
  const setSearch = (query: string) => {
      search.value = query
      meta.value.page = 1
      fetchData()
  }

  const createRecord = async (data: any) => {
      loading.value = true
      try {
          await service.post(data)
          fetchData()
      } finally {
          loading.value = false
      }
  }

  const updateRecord = async (id: string, data: any) => {
      loading.value = true
      try {
          await service.put(id, data)
          fetchData()
      } finally {
          loading.value = false
      }
  }

  const deleteRecord = async (id: string) => {
      loading.value = true
      try {
          await service.delete(id)
          fetchData()
      } finally {
          loading.value = false
      }
  }

  return {
    dataList,
    meta,
    loading,
    filters,
    search,
    fetchData,
    setPage,
    setFilters,
    setSearch,
    createRecord,
    updateRecord,
    deleteRecord
  }
})
`;
  fs.writeFileSync(path.join(storesDir, `${lowerName}Store.ts`), storeContent);

  // 2. Composable
  const defaultForm = entity.fields.map((f) => `${f.name}: ""`).join(", ");
  const composableContent = `import { ref } from "vue";
import { ${storeName} } from "../stores/${lowerName}Store";
import { storeToRefs } from "pinia";

export function ${composableName}() {
  const store = ${storeName}();
  const { dataList, meta, loading } = storeToRefs(store);

  const openFormDialog = ref(false);
  const editingId = ref<string | null>(null);
  const form = ref<any>({ ${defaultForm} });

  const openDeleteDialog = ref(false);
  const deleteId = ref<string | null>(null);

  const openCreate = () => {
    editingId.value = null;
    form.value = { ${defaultForm} };
    openFormDialog.value = true;
  };

  const openEdit = (row: any) => {
    editingId.value = row.id;
    form.value = {
${entity.fields.map((f) => `      ${f.name}: row.${f.name},`).join("\n")}
    };
    openFormDialog.value = true;
  };

  const openDelete = (id: string) => {
    deleteId.value = id;
    openDeleteDialog.value = true;
  };

  const onSubmit = async () => {
    try {
      const payload = { ...form.value };
      ${entity.fields
        .filter((f) => f.type === "number")
        .map((f) => `payload.${f.name} = Number(payload.${f.name});`)
        .join("\n      ")}

      if (editingId.value) {
          await store.updateRecord(editingId.value, payload);
      } else {
          await store.createRecord(payload);
      }

      openFormDialog.value = false;
    } catch {
    }
  };

  const confirmDelete = async () => {
    if (!deleteId.value) return;
    try {
      await store.deleteRecord(deleteId.value);
      openDeleteDialog.value = false;
    } catch {
    }
  };

  const changePageSize = (size: number) => {
    meta.value.limit = size;
    store.setPage(1);
    store.fetchData();
  };

  return {
    data: dataList,
    meta,
    loading,
    form,
    editingId,
    openFormDialog,
    openDeleteDialog,
    openCreate,
    openEdit,
    openDelete,
    onSubmit,
    confirmDelete,
    load: store.fetchData,
    setFilters: store.setFilters,
    setPage: store.setPage,
    updateFilters: (filters: Record<string, any>) => store.setFilters(filters),
    changePage: (page: number) => store.setPage(page),
    changePageSize
  };
}
`;
  fs.writeFileSync(
    path.join(composablesDir, `use${entity.name}.ts`),
    composableContent,
  );

  // 3. Components
  // Header
  const headerContent = `<script setup lang="ts">
import { Database } from "lucide-vue-next"
import Button from "@/components/ui/button/Button.vue"
import HeaderPage from "@/components/HeaderPage/index.vue"

defineEmits(["create"])
</script>

<template>
  <HeaderPage title="${entity.plural} Management" class="mb-4" :icon="Database" subtitle="Manage ${entity.plural.toLowerCase()} data">
    <Button @click="$emit('create')">
      Create ${entity.name}
    </Button>
  </HeaderPage>
</template>
`;
  fs.writeFileSync(
    path.join(componentsDir, `${entity.name}Header.vue`),
    headerContent,
  );

  // Delete Dialog
  const deleteDialogContent = `<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const open = defineModel<boolean>("open")

defineProps<{
  loading: boolean
}>()

defineEmits(["confirm"])
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
        <AlertDialogDescription>
          This action cannot be undone. This will permanently delete the ${entity.name.toLowerCase()}
          and all associated data.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel :disabled="loading">Cancel</AlertDialogCancel>
        <AlertDialogAction 
          @click="$emit('confirm')" 
          :disabled="loading"
          class="bg-destructive text-destructive-foreground hover:bg-destructive/90"
        >
          {{ loading ? 'Deleting...' : 'Continue' }}
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
`;
  fs.writeFileSync(
    path.join(componentsDir, `${entity.name}DeleteDialog.vue`),
    deleteDialogContent,
  );

  // Form Dialog
  const formDialogContent = `<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import Button from "@/components/ui/button/Button.vue"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const open = defineModel<boolean>("open")

defineProps<{
  loading: boolean
  editingId: string | null
  form: any
}>()

defineEmits(["submit", "update:form"])
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="sm:max-w-[550px]">
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update ${entity.name}" : "Create ${entity.name}" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')" class="mt-4">
        <FieldGroup>
          <FieldSet>
            <div class="grid grid-cols-1 gap-4">
${entity.fields
  .map(
    (f) => `              <Field>
                <FieldLabel>${f.label}</FieldLabel>
                <Input :type="'${f.type === "number" ? "number" : "text"}'" :model-value="form.${f.name}" @update:model-value="$emit('update:form', { ...form, ${f.name}: $event })" />
              </Field>`,
  )
  .join("\n")}
            </div>
          </FieldSet>

          <div class="flex justify-end gap-3 mt-6 pt-4 border-t">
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
`;
  fs.writeFileSync(
    path.join(componentsDir, `${entity.name}FormDialog.vue`),
    formDialogContent,
  );

  // Table
  const tableContent = `<script setup lang="ts">
import { h, ref } from "vue"
import type { ColumnDef, Table } from "@tanstack/vue-table"
import DataTable from "@/components/DataTable.vue"
import DataTableColumnHeader from "@/components/DataTableColumnHeader.vue"
import DropdownAction from "@/components/DataTableDropDown.vue"
import DataTablePagination from "@/components/DataTablePagination.vue"
import DataTableFilters from "@/components/DataTableFilters.vue"
import DataTableToolbar from "@/components/DataTableToolbar.vue"

const props = defineProps<{
  data: any[]
  meta: any
}>()

const emit = defineEmits(["edit", "delete", "changePage", "changePageSize", "updateFilters"])

const table = ref<Table<any> | null>(null)

const columns: ColumnDef<any>[] = [
  {
    accessorKey: "no",
    header: () => h("div", { class: "text-left pl-1 w-[20px]" }, "No"),
    cell: ({ row }) => h("div", { class: "text-left pl-1 font-medium" }, row.index + 1),
  },
${entity.fields
  .map(
    (f) => `  {
    accessorKey: "${f.name}",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "${f.label}" }),
    cell: ({ row }) => row.getValue("${f.name}"),
  },`,
  )
  .join("\n")}
  {
    accessorKey: "created_at",
    header: ({ column }) => h(DataTableColumnHeader, { column, title: "Created At" }),
    cell: ({ row }) => {
        const date = new Date(row.getValue("created_at") as string);
        return date.toLocaleDateString();
    },
  },
  {
    id: "actions",
    header: () => "Action",
    cell: ({ row }) =>
      h(DropdownAction, {
        data: { id: String(row.original.id) },
        onEdit: () => emit("edit", row.original),
        onDelete: () => emit("delete", row.original.id),
      }),
  },
]
</script>

<template>
  <div class="bg-card rounded-md border mt-4">
    <div class="p-4 border-b bg-muted/30 flex items-center justify-between" v-if="data && table">
      <div class="flex gap-2">
        <DataTableFilters :filters="[
          { key: 'name', type: 'text', title: 'Name' }
        ]" :table="table" @update:filters="$emit('updateFilters', $event)" />
        <DataTableToolbar :table="table" />
      </div>
    </div>
    <div class="p-4">
      <DataTable :columns="columns" :data="data" @update:table="table = $event">
      </DataTable>
    </div>
    <div class="p-4 border-t bg-muted/30">
      <DataTablePagination :meta="meta" @changePage="$emit('changePage', $event)"
        @changePageSize="$emit('changePageSize', $event)" />
    </div>
  </div>
</template>
`;
  fs.writeFileSync(
    path.join(componentsDir, `${entity.name}Table.vue`),
    tableContent,
  );

  // 3.5 Widget
  const widgetContent = `<script setup lang="ts">
import {
  Card,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import Badge from "@/components/ui/badge/Badge.vue"
import { Database, TrendingUp, Activity } from "lucide-vue-next"

defineProps<{
  total?: number
}>()
</script>

<template>
  <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
    <!-- Total Records -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Total ${entity.plural}
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Total recorded ${entity.plural.toLowerCase()} in the system
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Database />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold">
        <Badge variant="transparent" class="text-lg">
          {{ total || 0 }}
        </Badge>
      </CardContent>
    </Card>

    <!-- Active vs Inactive Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Status Overview
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Currently active vs inactive mapping
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <Activity />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Active: {{ total || 0 }}
        </Badge>
        <Badge variant="transparent">
          Inactive: 0
        </Badge>
      </CardContent>
    </Card>

    <!-- This Month Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Added This Month
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Number of new ${entity.plural.toLowerCase()} recorded this month
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <TrendingUp />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Count: 0
        </Badge>
      </CardContent>
    </Card>

    <!-- This Week Placeholder -->
    <Card class="p-6 gap-6 border">
      <CardTitle class="flex justify-between items-start">
        <div class="flex flex-col min-h-14">
          <h1 class="text-xl font-normal">
            Added This Week
          </h1>
          <p class="text-xs font-normal text-muted-foreground max-w-56 line-clamp-2">
            Number of new ${entity.plural.toLowerCase()} recorded this week
          </p>
        </div>
        <Badge variant="icon" class="mt-1">
          <TrendingUp />
        </Badge>
      </CardTitle>
      <CardContent class="font-bold flex gap-2 items-center h-full">
        <Badge variant="transparent">
          Count: 0
        </Badge>
      </CardContent>
    </Card>
  </div>
</template>
`;
  fs.writeFileSync(
    path.join(componentsDir, `${entity.name}Widget.vue`),
    widgetContent,
  );

  // 4. Page
  const pageContent = `<script setup lang="ts">
import { onMounted } from "vue"
import ${entity.name}Header from "../components/${entity.name}Header.vue"
import ${entity.name}Widget from "../components/${entity.name}Widget.vue"
import ${entity.name}Table from "../components/${entity.name}Table.vue"
import ${entity.name}FormDialog from "../components/${entity.name}FormDialog.vue"
import ${entity.name}DeleteDialog from "../components/${entity.name}DeleteDialog.vue"
import { ${composableName} } from "../composables/${composableName}"

const {
  data,
  meta,
  loading,
  form,
  editingId,
  openFormDialog,
  openDeleteDialog,
  openCreate,
  openEdit,
  openDelete,
  onSubmit,
  confirmDelete,
  load,
  changePage,
  changePageSize,
  updateFilters
} = ${composableName}()

onMounted(() => {
  load()
})
</script>

<template>
  <div class="p-4 h-screen">
    <${entity.name}Header @create="openCreate" />
    
    <${entity.name}Widget :total="meta.total" class="mb-4" />

    <${entity.name}Table 
      :data="data" 
      :meta="meta"
      @edit="openEdit" 
      @delete="openDelete"
      @changePage="changePage"
      @changePageSize="changePageSize"
      @updateFilters="updateFilters"
    />

    <${entity.name}FormDialog 
      v-model:open="openFormDialog"
      :loading="loading"
      :editing-id="editingId"
      :form="form"
      @update:form="form = $event"
      @submit="onSubmit"
    />

    <${entity.name}DeleteDialog 
      v-model:open="openDeleteDialog"
      :loading="loading"
      @confirm="confirmDelete"
    />
  </div>
</template>
`;
  fs.writeFileSync(path.join(pagesDir, `${entity.name}Page.vue`), pageContent);

  // 5. Index
  const indexContent = `export { default as ${entity.name}Page } from './pages/${entity.name}Page.vue'
export * from './composables/${composableName}'
`;
  fs.writeFileSync(path.join(entityDir, "index.ts"), indexContent);
});

console.log("Successfully generated all master data components!");

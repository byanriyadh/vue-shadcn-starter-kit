import { ref } from "vue";
import { useProductStore } from "../stores/productStore";
import { storeToRefs } from "pinia";

export function useProduct() {
  const store = useProductStore();
  const { dataList, meta, loading } = storeToRefs(store);

  const openFormDialog = ref(false);
  const editingId = ref<string | null>(null);
  const form = ref<any>({ product_code: "", name: "", slug: "", price: "" });

  const openDeleteDialog = ref(false);
  const deleteId = ref<string | null>(null);

  const openCreate = () => {
    editingId.value = null;
    form.value = { product_code: "", name: "", slug: "", price: "" };
    openFormDialog.value = true;
  };

  const openEdit = (row: any) => {
    editingId.value = row.id;
    form.value = {
      product_code: row.product_code,
      name: row.name,
      slug: row.slug,
      price: row.price,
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
      payload.price = Number(payload.price);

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

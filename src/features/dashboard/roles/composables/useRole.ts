import { ref } from "vue";
import { useRoleStore } from "../stores/roleStore";
import { storeToRefs } from "pinia";

export function useRole() {
  const store = useRoleStore();
  const { roles, meta, loading } = storeToRefs(store);

  // Local state for UI
  const openFormDialog = ref(false);
  const editingId = ref<string | null>(null);
  const form = ref<any>({ name: "", description: "" });

  const openDeleteDialog = ref(false);
  const deleteId = ref<string | null>(null);

  const openCreate = () => {
    editingId.value = null;
    form.value = { name: "", description: "" };
    openFormDialog.value = true;
  };

  const openEdit = (row: any) => {
    editingId.value = row.id;
    form.value = {
      name: row.name,
      description: row.description || ""
    };
    openFormDialog.value = true;
  };

  const openDelete = (id: string) => {
    deleteId.value = id;
    openDeleteDialog.value = true;
  };

  const onSubmit = async () => {
    try {
      if (editingId.value) {
          await store.updateRole(editingId.value, form.value);
      } else {
          await store.createRole(form.value);
      }
      openFormDialog.value = false;
    } catch {
        // Errors logged in store
    }
  };

  const confirmDelete = async () => {
    if (!deleteId.value) return;
    try {
      await store.deleteRole(deleteId.value);
      openDeleteDialog.value = false;
    } catch {
        // Errors logged in store
    }
  };

  // Proxy methods to store
  const load = store.fetchRoles;
  const setFilters = store.setFilters;
  const setPage = store.setPage;
  const updateFilters = (filters: Record<string, any>) => store.setFilters(filters);
  const changePage = (page: number) => store.setPage(page);
  const changePageSize = (size: number) => {
    meta.value.limit = size;
    store.fetchRoles();
  };

  return {
    data: roles,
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
    setFilters,
    setPage,
    updateFilters,
    changePage,
    changePageSize
  };
}

import { ref } from "vue";
import { useUserStore } from "../stores/userStore";
import { storeToRefs } from "pinia";

export function useUser() {
  const store = useUserStore();
  const { users, meta, loading, userWidget } = storeToRefs(store); // Reactive state from store

  // Local state for UI (dialogs, forms)
  const openFormDialog = ref(false);
  const editingId = ref<string | null>(null);
  const form = ref<any>({ name: "", email: "", password: "" });

  const openDeleteDialog = ref(false);
  const deleteId = ref<string | null>(null);

  const openCreate = () => {
    editingId.value = null;
    form.value = { name: "", email: "", password: "" };
    openFormDialog.value = true;
  };

  const openEdit = (row: any) => {
    editingId.value = row.id;
    form.value = {
      name: row.name,
      email: row.email,
      password: "", // Don't pre-fill password
    };
    openFormDialog.value = true;
  };

  const openDelete = (id: string) => {
    deleteId.value = id;
    openDeleteDialog.value = true;
  };

  const onSubmit = async () => {
    // loading is handled by store actions, but we might want to check it or set local if needed.
    // Store actions set store.loading, which is reactive here.
    try {
      const payload = { ...form.value };
      if (editingId.value && !payload.password) {
        delete payload.password;
      }

      if (editingId.value) {
          await store.updateUser(editingId.value, payload);
      } else {
          await store.createUser(payload);
      }

      openFormDialog.value = false;
    } catch {
        // Errors logged in store
    }
  };

  const confirmDelete = async () => {
    if (!deleteId.value) return;
    try {
      await store.deleteUser(deleteId.value);
      openDeleteDialog.value = false;
    } catch {
        // Errors logged in store
    }
  };

  // Proxy methods to store
  const load = store.fetchUsers;
  const setFilters = store.setFilters;
  const setPage = store.setPage;
  const updateFilters = (filters: Record<string, any>) => store.setFilters(filters);
  const changePage = (page: number) => store.setPage(page);
  const changePageSize = (size: number) => {
    meta.value.limit = size;
    store.setPage(1); // Modifying store state directly via ref or action? defineStore returns refs, so meta is ref.
    // Actually meta is ref in store. We can modify it? 
    // Best practice: action. But for now we can mutate since it's a ref.
    // Better: create setLimit action. But for now let's manually trigger load.
    store.fetchUsers();
  };
  const getWidget = store.getWidget;

  return {
    data: users, // Alias for compatibility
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
    changePageSize,
    getWidget,
    userWidget
  };
}

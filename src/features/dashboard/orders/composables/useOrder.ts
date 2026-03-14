import { ref, onMounted } from "vue";
import { useOrderStore } from "../stores/orderStore";
import { storeToRefs } from "pinia";
import { apiFetch } from "@/lib/api";

export function useOrder() {
  const store = useOrderStore();
  const { dataList, meta, loading } = storeToRefs(store);

  const openFormDialog = ref(false);
  const editingId = ref<string | null>(null);
  const form = ref<any>({
    order_code: "",
    customer_id: "",
    ship_mode_id: "",
    city_id: "",
    order_date: new Date().toISOString().split("T")[0],
    ship_date: new Date().toISOString().split("T")[0],
    status: "pending",
    notes: "",
  });

  const openDeleteDialog = ref(false);
  const deleteId = ref<string | null>(null);

  const openCreate = () => {
    editingId.value = null;
    form.value = {
      order_code: "",
      customer_id: "",
      ship_mode_id: "",
      city_id: "",
      order_date: new Date().toISOString().split("T")[0],
      ship_date: new Date().toISOString().split("T")[0],
      status: "pending",
      notes: "",
    };
    openFormDialog.value = true;
  };

  const openEdit = (row: any) => {
    editingId.value = row.id;
    form.value = {
      order_code: row.order_code,
      customer_id: row.customer_id,
      ship_mode_id: row.ship_mode_id,
      city_id: row.city_id,
      order_date: row.order_date ? row.order_date.split("T")[0] : "",
      ship_date: row.ship_date ? row.ship_date.split("T")[0] : "",
      status: row.status,
      notes: row.notes || "",
    };
    openFormDialog.value = true;
  };

  const openDelete = (id: string) => {
    deleteId.value = id;
    openDeleteDialog.value = true;
  };

  const countries = ref<any[]>([]);
  const regions = ref<any[]>([]);
  const states = ref<any[]>([]);
  const cities = ref<any[]>([]);

  const fetchLocations = async () => {
    try {
      const [countryRes, regionRes, stateRes, cityRes] = await Promise.all([
        apiFetch<any>("/countries?limit=100"),
        apiFetch<any>("/regions?limit=100"),
        apiFetch<any>("/states?limit=500"),
        apiFetch<any>("/cities?limit=1000"),
      ]);
      countries.value = countryRes.data || [];
      regions.value = regionRes.data || [];
      states.value = stateRes.data || [];
      cities.value = cityRes.data || [];
    } catch (error) {
      console.error("Failed to fetch locations", error);
    }
  };

  onMounted(() => {
    fetchLocations();
  });

  const onSubmit = async () => {
    try {
      const payload = { ...form.value };
      if (editingId.value) {
        await store.updateRecord(editingId.value, payload);
      } else {
        await store.createRecord(payload);
      }
      openFormDialog.value = false;
    } catch (error) {
      console.error("Failed to submit order", error);
    }
  };

  const confirmDelete = async () => {
    if (!deleteId.value) return;
    try {
      await store.deleteRecord(deleteId.value);
      openDeleteDialog.value = false;
    } catch (error) {
      console.error("Failed to delete order", error);
    }
  };

  const changePageSize = (size: number) => {
    meta.value.limit = size;
    store.setPage(1);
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
    changePageSize,
    countries,
    regions,
    states,
    cities,
  };
}

import { ref, computed } from "vue";
import { useResourceService } from "@/services/resource.service";

export function useResource<T>(
  resource: string,
  mode: "table" | "dropdown" = "table"
) {
  const data = ref<T[]>([]);
  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  });
  const service = useResourceService(resource);

  const filters = ref<Record<string, any>>({});
  const search = ref("");

  const isDropdown = mode === "dropdown";

  async function load() {
    const params = isDropdown
      ? { search: search.value, limit: 9999 }
      : { page: meta.value.page, limit: meta.value.limit, search: search.value, ...filters.value };

    const res = await service.get(params);

    const rawData = res.data ?? [];
    // Enforce limit on frontend if server-side doesn't respect it in table mode
    data.value = !isDropdown ? rawData.slice(0, meta.value.limit) : rawData;

    if (!isDropdown) {
      const responseMeta = res.meta || {};
      const total = responseMeta.total ?? rawData.length;
      const limit = responseMeta.limit ?? meta.value.limit;

      meta.value = {
        ...meta.value,
        ...responseMeta,
        total,
        limit,
        total_pages: responseMeta.total_pages ?? Math.ceil(total / limit)
      };
    }
  }

  function setFilters(newFilters: Record<string, any>) {
    filters.value = newFilters;
    meta.value.page = 1;
    load();
  }

  function setPage(page: number) {
    meta.value.page = page;
    load();
  }

  const dropdownOptions = computed(() =>
    data.value.map((item: any) => ({
      label: item.name ?? item.label ?? item.title,
      value: item.id ?? item.value,
    }))
  );

  return {
    data,
    meta,
    filters,
    search,
    load,
    setFilters,
    setPage,
    dropdownOptions,
  };
}

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface Product {
  id: string
  product_code: any
  name: any
  slug: any
  price: any
  created_at?: string
}

export const useProductStore = defineStore('products', () => {
  const service = useResourceService('products')
  
  const dataList = ref<Product[]>([])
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
      
      const responseMeta = res.meta || res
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

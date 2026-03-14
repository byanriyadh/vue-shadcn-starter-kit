import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface Role {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export const useRoleStore = defineStore('roles', () => {
  const service = useResourceService('roles')
  
  const roles = ref<Role[]>([])
  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  })
  const loading = ref(false)
  const filters = ref<Record<string, any>>({})
  const search = ref('')

  const fetchRoles = async () => {
    loading.value = true
    try {
      const params = {
        page: meta.value.page,
        limit: meta.value.limit,
        search: search.value,
        ...filters.value
      }
      const res = await service.get(params)
      roles.value = res.data ?? []
      
      const responseMeta = res.meta || res
      meta.value = {
        ...meta.value,
        ...responseMeta,
        total: responseMeta.total ?? roles.value.length,
        total_pages: responseMeta.total_pages ?? Math.ceil((responseMeta.total ?? roles.value.length) / meta.value.limit)
      }
    } catch (error) {
      console.error('Failed to fetch roles', error)
    } finally {
      loading.value = false
    }
  }

  const setPage = (page: number) => {
    meta.value.page = page
    fetchRoles()
  }

  const setFilters = (newFilters: Record<string, any>) => {
    filters.value = newFilters
    meta.value.page = 1
    fetchRoles()
  }
  
  const setSearch = (query: string) => {
      search.value = query
      meta.value.page = 1
      fetchRoles()
  }

  const createRole = async (data: any) => {
      loading.value = true
      try {
          await service.post(data)
          fetchRoles()
      } finally {
          loading.value = false
      }
  }

  const updateRole = async (id: string, data: any) => {
      loading.value = true
      try {
          await service.put(id, data)
          fetchRoles()
      } finally {
          loading.value = false
      }
  }

  const deleteRole = async (id: string) => {
      loading.value = true
      try {
          await service.delete(id)
          fetchRoles()
      } finally {
          loading.value = false
      }
  }

  return {
    roles,
    meta,
    loading,
    filters,
    search,
    fetchRoles,
    setPage,
    setFilters,
    setSearch,
    createRole,
    updateRole,
    deleteRole
  }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface Permission {
  id: string
  name: string
  code: string
  group: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface GroupedPermission {
  group: string
  items: Permission[]
}

export const usePermissionStore = defineStore('permissions', () => {
  const service = useResourceService('permissions')
  
  const permissions = ref<GroupedPermission[]>([])
  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  })
  const loading = ref(false)
  const filters = ref<Record<string, any>>({})
  const search = ref('')

  const fetchPermissions = async () => {
    loading.value = true
    try {
      const params = {
        page: meta.value.page,
        limit: meta.value.limit,
        search: search.value,
        ...filters.value
      }
      const res = await service.get(params)
      const rawData = res.data ?? []
      
      // Fallback: If backend returns flat list, group it here
      if (rawData.length > 0 && !rawData[0].items) {
          const grouped: Record<string, Permission[]> = {}
          const order: string[] = []
          rawData.forEach((p: Permission) => {
              const g = p.group || 'Others'
              if (!grouped[g]) {
                  grouped[g] = []
                  order.push(g)
              }
              grouped[g].push(p)
          })
          permissions.value = order.map(g => ({ group: g, items: grouped[g] as Permission[] }))
      } else {
          permissions.value = rawData as GroupedPermission[]
      }
      
      const responseMeta = res.meta || res
      const totalItems = permissions.value.reduce((acc, g) => acc + g.items.length, 0)
      
      meta.value = {
        ...meta.value,
        ...responseMeta,
        total: responseMeta.total ?? totalItems,
        total_pages: responseMeta.total_pages ?? Math.ceil((responseMeta.total ?? totalItems) / meta.value.limit)
      }
    } catch (error) {
      console.error('Failed to fetch permissions', error)
    } finally {
      loading.value = false
    }
  }

  const setPage = (page: number) => {
    meta.value.page = page
    fetchPermissions()
  }

  const setFilters = (newFilters: Record<string, any>) => {
    filters.value = newFilters
    meta.value.page = 1
    fetchPermissions()
  }
  
  const setSearch = (query: string) => {
      search.value = query
      meta.value.page = 1
      fetchPermissions()
  }

  const createPermission = async (data: any) => {
      loading.value = true
      try {
          await service.post(data)
          fetchPermissions()
      } finally {
          loading.value = false
      }
  }

  const updatePermission = async (id: string, data: any) => {
      loading.value = true
      try {
          await service.put(id, data)
          fetchPermissions()
      } finally {
          loading.value = false
      }
  }

  const deletePermission = async (id: string) => {
      loading.value = true
      try {
          await service.delete(id)
          fetchPermissions()
      } finally {
          loading.value = false
      }
  }

  return {
    permissions,
    meta,
    loading,
    filters,
    search,
    fetchPermissions,
    setPage,
    setFilters,
    setSearch,
    createPermission,
    updatePermission,
    deletePermission
  }
})

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role?: string
  status?: string
}

export const useUserStore = defineStore('users', () => {
  const service = useResourceService('users')
  
  const users = ref<User[]>([])
  const meta = ref({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  })
  const loading = ref(false)
  const filters = ref<Record<string, any>>({})
  const search = ref('')

  const fetchUsers = async () => {
    loading.value = true
    try {
      const params = {
        page: meta.value.page,
        limit: meta.value.limit,
        search: search.value,
        ...filters.value
      }
      const res = await service.get(params)
      users.value = res.data ?? []
      
      const responseMeta = res.meta || res
      meta.value = {
        ...meta.value,
        ...responseMeta,
        total: responseMeta.total ?? users.value.length,
        total_pages: responseMeta.total_pages ?? Math.ceil((responseMeta.total ?? users.value.length) / meta.value.limit)
      }
    } catch (error) {
      console.error('Failed to fetch users', error)
    } finally {
      loading.value = false
    }
  }

  const setPage = (page: number) => {
    meta.value.page = page
    fetchUsers()
  }

  const setFilters = (newFilters: Record<string, any>) => {
    filters.value = newFilters
    meta.value.page = 1
    fetchUsers()
  }
  
  const setSearch = (query: string) => {
      search.value = query
      meta.value.page = 1
      fetchUsers()
  }

  const createUser = async (data: any) => {
      loading.value = true
      try {
          await service.post(data)
          fetchUsers() // Refresh list
      } finally {
          loading.value = false
      }
  }

  const updateUser = async (id: string, data: any) => {
      loading.value = true
      try {
          await service.put(id, data)
          fetchUsers()
      } finally {
          loading.value = false
      }
  }

  const deleteUser = async (id: string) => {
      loading.value = true
      try {
          await service.delete(id)
          fetchUsers()
      } finally {
          loading.value = false
      }
  }

  const userWidget = ref({
    total_users: 0,
    active_users: 0,
    inactive_users: 0,
    this_month_users: 0,
    last_month_users: 0,
    this_week_users: 0,
    last_week_users: 0,
  })

  const getWidget = async () => {
    try {
        const res = await service.getWidget()
        const widget = res.data
        userWidget.value = {
            total_users: widget.total_users,
            active_users: widget.active_users,
            inactive_users: widget.inactive_users,
            this_month_users: widget.this_month_users,
            last_month_users: widget.last_month_users,
            this_week_users: widget.this_week_users,
            last_week_users: widget.last_week_users,
        }
    } catch (e) {
        console.error('Failed to fetch widget', e)
    }
  }

  return {
    users,
    meta,
    loading,
    filters,
    search,
    userWidget,
    fetchUsers,
    setPage,
    setFilters,
    setSearch,
    createUser,
    updateUser,
    deleteUser,
    getWidget
  }
})

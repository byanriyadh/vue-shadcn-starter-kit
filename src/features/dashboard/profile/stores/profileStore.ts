import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useResourceService } from '@/services/resource.service'

export interface Profile {
  fullName: string
  email: string
  phone: string
  username: string
  bio: string
  dateOfBirth: string
  gender: string
  address: string
}

export const useProfileStore = defineStore('profile', () => {
  const service = useResourceService('profile/me')
  
  const profile = ref<Profile | null>(null)
  const loading = ref(false)

  const fetchProfile = async () => {
    loading.value = true
    try {
      const res = await service.get()
      profile.value = res.data
    } catch (error) {
      console.error('Failed to fetch profile', error)
    } finally {
      loading.value = false
    }
  }

  const updateProfile = async (data: any) => {
    loading.value = true
    try {
      await service.put('', data) // Assuming PUT /profile/me
      await fetchProfile()
      // Optionally update auth user data if needed
    } finally {
      loading.value = false
    }
  }

  return {
    profile,
    loading,
    fetchProfile,
    updateProfile
  }
})

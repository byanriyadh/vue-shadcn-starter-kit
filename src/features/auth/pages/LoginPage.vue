<script setup lang="ts">
import { ref, watch } from "vue"
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Field,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useResourceService } from "@/services/resource.service"
import Spinner from "@/components/ui/spinner/Spinner.vue"
import { useRouter } from "vue-router"
import ModeToggle from "@/components/ModeToggle.vue"
import { useAuthStore } from "@/features/auth/stores/auth"

const service = useResourceService('auth/login');
const authStore = useAuthStore()
const errors = ref<Record<string, string>>({})
const generalError = ref("")
const loading = ref(false)
const form = ref({
  email: "",
  password: "",
});
const router = useRouter()

const handleSubmit = async () => {
  errors.value = {}
  generalError.value = ""
  loading.value = true
  try {
    const res = await service.post(form.value)
    
    // Assuming res.data contains the token string based on previous code
    // If the API returns a user object too, we should pass it here
    // For now, consistent with previous implementation:
    authStore.login(res.data)

    form.value = {
      email: "",
      password: "",
    }

    router.push('/dashboard')
  } catch (err: any) {
    if (err.status === 400 && err.errors) {
      errors.value = err.errors
      return
    }

    if (err.status === 401) {
      generalError.value = err.message
      return
    }

    generalError.value = "Something went wrong"
  } finally {
    loading.value = false
  }
}

watch(() => form.value.email, () => {
  delete errors.value.email
})

watch(() => form.value.password, () => {
  delete errors.value.password
})
</script>

<template>
  <div class="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
    <div class="w-full max-w-sm md:max-w-4xl">
      <div class="flex flex-col gap-6">
        <Card class="overflow-hidden p-0 border">
          <CardContent class="grid p-0 md:grid-cols-2">
            <form class="p-6 md:p-8" @submit.prevent="handleSubmit">
              <FieldGroup>
                <div class="flex flex-col items-center gap-2 text-center">
                  <h1 class="text-2xl font-bold">
                    Welcome back
                  </h1>
                  <p class="text-muted-foreground text-balance">
                    Login to your Acme Inc account
                  </p>
                </div>
                <Field>
                  <FieldLabel for="email">
                    Email
                  </FieldLabel>
                  <Input id="email" type="text" placeholder="m@example.com" v-model="form.email"
                    :class="{ 'border-destructive': errors.email }" />
                  <p v-if="errors.email" class="text-sm text-destructive">
                    {{ errors.email }}
                  </p>
                </Field>
                <Field>
                  <div class="flex items-center">
                    <FieldLabel for="password">
                      Password
                    </FieldLabel>
                  </div>
                  <Input id="password" type="password" v-model="form.password"
                    :class="{ 'border-destructive': errors.password }" />
                  <p v-if="errors.password" class="text-sm text-destructive">
                    {{ errors.password }}
                  </p>
                </Field>
                <Field>
                  <p v-if="generalError" class="text-sm text-destructive">
                    {{ generalError }}
                  </p>
                  <Button type="submit" :disabled="loading">
                    <Spinner v-show="loading" />
                    Login
                  </Button>
                  <ModeToggle />
                </Field>
              </FieldGroup>
            </form>
            <div class="bg-muted relative hidden md:block py-10 ">
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import Button from "@/components/ui/button/Button.vue"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const open = defineModel<boolean>("open")

defineProps<{
  loading: boolean
  editingId: string | null
  form: {
    name?: string
    email: string
    password?: string
  }
}>()

defineEmits(["submit", "update:form"])
</script>


<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="sm:max-w-[550px]">
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update User" : "Create User" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')" class="mt-4">
        <FieldGroup>
          <FieldSet>
            <div class="grid grid-cols-2 gap-2">
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input :model-value="form.name" @update:model-value="$emit('update:form', { ...form, name: $event })"
                  placeholder="John Doe" />
              </Field>

              <Field>
                <FieldLabel>Email Address</FieldLabel>
                <Input :model-value="form.email" @update:model-value="$emit('update:form', { ...form, email: $event })"
                  placeholder="john@example.com" />
              </Field>
            </div>

            <Field>
              <FieldLabel>
                {{ editingId ? "New Password (optional)" : "Password" }}
              </FieldLabel>
              <Input type="password" :model-value="form.password"
                @update:model-value="$emit('update:form', { ...form, password: $event })" placeholder="********" />
              <p v-if="editingId" class="text-[10px] text-muted-foreground mt-1">
                Leave blank to keep existing password.
              </p>
            </Field>
          </FieldSet>

          <div class="flex justify-end gap-3 mt-6 pt-4 border-t">
            <AlertDialogCancel as-child>
              <Button variant="outline">Cancel</Button>
            </AlertDialogCancel>
            <Button type="submit" :disabled="loading" class="min-w-[100px]">
              {{ loading ? "Saving..." : "Submit" }}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </AlertDialogContent>
  </AlertDialog>
</template>

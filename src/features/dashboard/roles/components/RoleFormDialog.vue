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
    name: string
    description: string
  }
}>()

defineEmits(["submit", "update:form"])
</script>


<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update Role" : "Create Role" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')">
        <FieldGroup>
          <FieldSet>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input
                :model-value="form.name"
                @update:model-value="$emit('update:form', { ...form, name: $event })"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Description</FieldLabel>
              <Input
                :model-value="form.description"
                @update:model-value="$emit('update:form', { ...form, description: $event })"
              />
            </Field>
          </FieldSet>

          <Field orientation="horizontal" class="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button type="submit" :disabled="loading">
              {{ loading ? "Saving..." : "Submit" }}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </AlertDialogContent>
  </AlertDialog>
</template>

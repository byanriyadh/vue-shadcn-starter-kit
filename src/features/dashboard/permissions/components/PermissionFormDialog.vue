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
    code: string
    group: string
    description: string
  }
}>()

defineEmits(["submit", "update:form"])
</script>


<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="sm:max-w-[500px]">
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update Permission" : "Create Permission" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')" class="mt-4">
        <FieldGroup>
          <FieldSet>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input
                :model-value="form.name"
                @update:model-value="$emit('update:form', { ...form, name: $event })"
                placeholder="e.g. Update User"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Code</FieldLabel>
              <Input
                :model-value="form.code"
                @update:model-value="$emit('update:form', { ...form, code: $event })"
                placeholder="e.g. update:user"
                class="font-mono"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Group</FieldLabel>
              <Input
                :model-value="form.group"
                @update:model-value="$emit('update:form', { ...form, group: $event })"
                placeholder="e.g. Users"
                required
              />
            </Field>

            <Field>
              <FieldLabel>Description</FieldLabel>
              <Input
                :model-value="form.description"
                @update:model-value="$emit('update:form', { ...form, description: $event })"
                placeholder="Brief description of this permission"
              />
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

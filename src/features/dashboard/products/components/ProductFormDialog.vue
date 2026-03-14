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
  form: any
}>()

defineEmits(["submit", "update:form"])
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="sm:max-w-[550px]">
      <AlertDialogHeader>
        <AlertDialogTitle>
          {{ editingId ? "Update Product" : "Create Product" }}
        </AlertDialogTitle>
      </AlertDialogHeader>

      <form @submit.prevent="$emit('submit')" class="mt-4">
        <FieldGroup>
          <FieldSet>
            <div class="grid grid-cols-1 gap-4">
              <Field>
                <FieldLabel>Product Code</FieldLabel>
                <Input :type="'text'" :model-value="form.product_code" @update:model-value="$emit('update:form', { ...form, product_code: $event })" />
              </Field>
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input :type="'text'" :model-value="form.name" @update:model-value="$emit('update:form', { ...form, name: $event })" />
              </Field>
              <Field>
                <FieldLabel>Slug</FieldLabel>
                <Input :type="'text'" :model-value="form.slug" @update:model-value="$emit('update:form', { ...form, slug: $event })" />
              </Field>
              <Field>
                <FieldLabel>Price</FieldLabel>
                <Input :type="'number'" :model-value="form.price" @update:model-value="$emit('update:form', { ...form, price: $event })" />
              </Field>
            </div>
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

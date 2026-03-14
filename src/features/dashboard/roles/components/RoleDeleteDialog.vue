<script setup lang="ts">
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Button from "@/components/ui/button/Button.vue"

defineProps<{
  open: boolean
  loading: boolean
}>()

defineEmits(["update:open", "confirm"])
</script>

<template>
  <AlertDialog :open="open" @update:open="$emit('update:open', $event)">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete Role</AlertDialogTitle>
      </AlertDialogHeader>

      <p class="text-sm text-muted-foreground">
        Are you sure you want to delete this role?
      </p>

      <div class="flex justify-end gap-2 mt-4">
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <Button variant="destructive" :disabled="loading" @click="$emit('confirm')">
          {{ loading ? "Deleting..." : "Delete" }}
        </Button>
      </div>
    </AlertDialogContent>
  </AlertDialog>
</template>

<script setup lang="ts">
  import { MoreHorizontal } from 'lucide-vue-next'
  import { Button } from '@/components/ui/button'
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
  } from '@/components/ui/dropdown-menu'

  defineProps<{
    data: {
      id: string
    }
  }>()

  defineEmits<{
    (e: 'edit', id: string): void
    (e: 'delete', id: string): void
    (e: 'expand'): void
  }>()
  </script>

  <template>
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="ghost" class="w-8 h-8 p-0">
          <MoreHorizontal class="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>

        <DropdownMenuItem @click="$emit('edit', data.id)">
          Update
        </DropdownMenuItem>

        <DropdownMenuItem
          class="text-red-600"
          @click="$emit('delete', data.id)"
        >
          Delete
        </DropdownMenuItem>

        <DropdownMenuItem @click="$emit('expand')">
          Expand
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </template>

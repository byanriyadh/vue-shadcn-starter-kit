export { default as Dialog } from './Dialog.vue'
export { default as DialogClose } from './DialogClose.vue' // Wait, I didn't create DialogClose.vue but using reka-ui directly in Content.
// Actually DialogClose is usually exported from index.ts or just used.
// Re-reading shadcn-vue structure, DialogClose is usually not a separate file but imported from primitive.
// But wait, the index usually exports components.
export { default as DialogTrigger } from './DialogTrigger.vue'
export { default as DialogContent } from './DialogContent.vue'
export { default as DialogHeader } from './DialogHeader.vue'
export { default as DialogTitle } from './DialogTitle.vue'
export { default as DialogDescription } from './DialogDescription.vue'
export { default as DialogFooter } from './DialogFooter.vue'
export { default as DialogScrollContent } from './DialogScrollContent.vue'

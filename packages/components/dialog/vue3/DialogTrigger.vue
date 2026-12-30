<script setup lang="ts">
import { useDialogContext } from './context';

const ctx = useDialogContext('DialogTrigger');

function handleClick(): void {
  ctx.setOpen(true);
}
</script>

<template>
  <button
    type="button"
    aria-haspopup="dialog"
    :aria-expanded="ctx.open.value ? 'true' : 'false'"
    :aria-controls="ctx.contentId"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { useDialogContext } from './context';

const ctx = useDialogContext('DialogClose');

function handleClick(): void {
  ctx.setOpen(false);
}
</script>

<template>
  <button type="button" @click="handleClick">
    <slot />
  </button>
</template>

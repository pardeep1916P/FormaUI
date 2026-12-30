<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import { getDialogPartClass } from '../common/classes';
import { useDialogContext } from './context';

const ctx = useDialogContext('DialogTitle');
let unregister: (() => void) | null = null;

onMounted(() => {
  unregister = ctx.registerTitle();
});

onBeforeUnmount(() => {
  unregister?.();
});
</script>

<template>
  <h2 :id="ctx.titleId" :class="getDialogPartClass('title')">
    <slot />
  </h2>
</template>

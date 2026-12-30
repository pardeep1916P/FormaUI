<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import { getDialogPartClass } from '../common/classes';
import { useDialogContext } from './context';

const ctx = useDialogContext('DialogDescription');
let unregister: (() => void) | null = null;

onMounted(() => {
  unregister = ctx.registerDescription();
});

onBeforeUnmount(() => {
  unregister?.();
});
</script>

<template>
  <p :id="ctx.descriptionId" :class="getDialogPartClass('description')">
    <slot />
  </p>
</template>

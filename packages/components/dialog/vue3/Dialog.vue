<script setup lang="ts">
import { computed, provide, ref, useId } from 'vue';
import { getDialogIds } from '../common/classes';
import { DIALOG_DEFAULTS } from '../spec/contract';
import { DIALOG_CONTEXT_KEY } from './context';

export interface VueDialogProps {
  open?: boolean;
  defaultOpen?: boolean;
}

const props = withDefaults(defineProps<VueDialogProps>(), {
  open: undefined,
  defaultOpen: DIALOG_DEFAULTS.defaultOpen,
});

const emit = defineEmits<{
  (event: 'update:open', value: boolean): void;
}>();

const ids = getDialogIds(useId());
const internalOpen = ref(props.defaultOpen);
const titleCount = ref(0);
const descriptionCount = ref(0);

const isControlled = computed(() => props.open !== undefined);
const isOpen = computed(() => (isControlled.value ? Boolean(props.open) : internalOpen.value));

function setOpen(nextOpen: boolean): void {
  if (!isControlled.value) {
    internalOpen.value = nextOpen;
  }
  emit('update:open', nextOpen);
}

function registerTitle(): () => void {
  titleCount.value += 1;
  return () => {
    titleCount.value = Math.max(0, titleCount.value - 1);
  };
}

function registerDescription(): () => void {
  descriptionCount.value += 1;
  return () => {
    descriptionCount.value = Math.max(0, descriptionCount.value - 1);
  };
}

provide(DIALOG_CONTEXT_KEY, {
  open: isOpen,
  setOpen,
  contentId: ids.contentId,
  titleId: ids.titleId,
  descriptionId: ids.descriptionId,
  hasTitle: computed(() => titleCount.value > 0),
  hasDescription: computed(() => descriptionCount.value > 0),
  registerTitle,
  registerDescription,
});
</script>

<template>
  <slot />
</template>

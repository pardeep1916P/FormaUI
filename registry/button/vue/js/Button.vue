<script setup>
import { computed } from 'vue';
import { cn } from '@formaui/core';
const props = defineProps({
  variant: { default: 'default' },
  size: { default: 'default' },
  type: { default: 'button' },
  disabled: { default: false },
  class: { default: undefined },
});
const classes = computed(() =>
  cn('ui-button', `ui-button--${props.variant}`, `ui-button--size-${props.size}`, props.class),
);
</script>

<template>
  <button
    data-slot="button"
    :data-variant="variant"
    :data-size="size"
    :type="type"
    :disabled="disabled"
    :class="classes"
  >
    <slot />
  </button>
</template>

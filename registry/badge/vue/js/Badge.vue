<script setup>
import { computed } from 'vue';
import { cn } from '@formaui/core';
const props = defineProps({
  variant: { default: 'default' },
  class: { default: undefined },
});
const classes = computed(() => cn('ui-badge', `ui-badge--${props.variant}`, props.class));
</script>

<template>
  <span data-slot="badge" :data-variant="variant" :class="classes">
    <slot />
  </span>
</template>

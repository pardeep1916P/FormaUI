<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@formaui/core';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

const props = withDefaults(
  defineProps<{
    variant?: BadgeVariant;
    class?: string;
  }>(),
  {
    variant: 'default',
    class: undefined,
  },
);

const classes = computed(() => cn('ui-badge', `ui-badge--${props.variant}`, props.class));
</script>

<template>
  <span data-slot="badge" :data-variant="variant" :class="classes">
    <slot />
  </span>
</template>

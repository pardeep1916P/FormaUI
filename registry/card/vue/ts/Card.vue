<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@formaui/core';

const props = defineProps<{
  title?: string;
  description?: string;
  class?: string;
}>();

const classes = computed(() => cn('ui-card', props.class));
</script>

<template>
  <div data-slot="card" :class="classes">
    <div v-if="title || description || $slots.header || $slots.action" class="ui-card__header">
      <slot name="header">
        <div v-if="title" data-slot="card-title" class="ui-card__title">{{ title }}</div>
        <div v-if="description" data-slot="card-description" class="ui-card__description">
          {{ description }}
        </div>
      </slot>
      <div v-if="$slots.action" data-slot="card-action" class="ui-card__action">
        <slot name="action" />
      </div>
    </div>
    <div v-if="$slots.default" data-slot="card-content" class="ui-card__content">
      <slot />
    </div>
    <div v-if="$slots.footer" data-slot="card-footer" class="ui-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

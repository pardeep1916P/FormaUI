<script setup lang="ts">
import { ref, useId } from 'vue';
import { cn } from '@formaui/core';

const props = withDefaults(
  defineProps<{
    text: string;
    class?: string;
  }>(),
  {
    class: undefined,
  },
);

const id = useId();
const visible = ref(false);
</script>

<template>
  <span
    style="position: relative; display: inline-flex"
    @mouseenter="visible = true"
    @mouseleave="visible = false"
    @focusin="visible = true"
    @focusout="visible = false"
  >
    <span :aria-describedby="visible ? id : undefined">
      <slot />
    </span>
    <span
      v-if="visible"
      :id="id"
      role="tooltip"
      data-slot="tooltip-content"
      data-state="instant-open"
      :class="cn('ui-tooltip__content', props.class)"
      style="
        position: absolute;
        bottom: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
      "
    >
      {{ text }}
    </span>
  </span>
</template>

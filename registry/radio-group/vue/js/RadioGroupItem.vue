<script setup>
import { computed, inject } from 'vue';
import { cn } from '@formaui/core';
const props = defineProps({
  value: {},
  disabled: { default: false },
  class: { default: undefined },
});
const group = inject('formaui-radio-group');
const checked = computed(() => group?.current.value === props.value);
const classes = computed(() => cn('ui-radio-group__item', props.class));
function onClick() {
  if (!props.disabled) group?.select(props.value);
}
</script>

<template>
  <button
    type="button"
    role="radio"
    data-slot="radio-group-item"
    :aria-checked="checked"
    :data-state="checked ? 'checked' : 'unchecked'"
    :disabled="disabled"
    :class="classes"
    @click="onClick"
  >
    <span v-if="checked" data-slot="radio-group-indicator" class="ui-radio-group__indicator">
      <svg class="ui-radio-group__dot" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
      </svg>
    </span>
  </button>
</template>

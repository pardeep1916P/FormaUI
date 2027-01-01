<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '@formaui/core';

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    class?: string;
  }>(),
  {
    modelValue: undefined,
    defaultChecked: false,
    disabled: false,
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [checked: boolean];
}>();

const internal = ref(props.defaultChecked);
const checked = computed(() =>
  props.modelValue !== undefined ? props.modelValue : internal.value,
);
const classes = computed(() => cn('ui-checkbox', props.class));

function toggle() {
  if (props.disabled) return;
  const next = !checked.value;
  if (props.modelValue === undefined) internal.value = next;
  emit('update:modelValue', next);
}
</script>

<template>
  <button
    type="button"
    role="checkbox"
    data-slot="checkbox"
    :aria-checked="checked"
    :data-state="checked ? 'checked' : 'unchecked'"
    :disabled="disabled"
    :class="classes"
    @click="toggle"
  >
    <span v-if="checked" data-slot="checkbox-indicator" class="ui-checkbox__indicator">
      <svg
        class="ui-checkbox__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  </button>
</template>

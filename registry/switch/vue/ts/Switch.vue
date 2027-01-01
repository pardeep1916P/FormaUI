<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '@formaui/core';

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    defaultChecked?: boolean;
    size?: 'sm' | 'default';
    disabled?: boolean;
    class?: string;
  }>(),
  {
    modelValue: undefined,
    defaultChecked: false,
    size: 'default',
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
const classes = computed(() => cn('ui-switch', `ui-switch--size-${props.size}`, props.class));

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
    role="switch"
    data-slot="switch"
    :data-size="size"
    :aria-checked="checked"
    :data-state="checked ? 'checked' : 'unchecked'"
    :disabled="disabled"
    :class="classes"
    @click="toggle"
  >
    <span data-slot="switch-thumb" class="ui-switch__thumb" />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@formaui/core';

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    options?: Array<{ label: string; value: string; disabled?: boolean }>;
    placeholder?: string;
    disabled?: boolean;
    size?: 'sm' | 'default';
    class?: string;
  }>(),
  {
    modelValue: '',
    options: () => [],
    placeholder: 'Select an option',
    disabled: false,
    size: 'default',
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const classes = computed(() =>
  cn('ui-select__trigger', `ui-select__trigger--size-${props.size}`, props.class),
);

function onChange(event: Event) {
  emit('update:modelValue', (event.target as HTMLSelectElement).value);
}
</script>

<template>
  <select
    data-slot="select-trigger"
    :data-size="size"
    :value="modelValue"
    :disabled="disabled"
    :class="classes"
    @change="onChange"
  >
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
      {{ opt.label }}
    </option>
  </select>
</template>

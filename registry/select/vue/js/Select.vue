<script setup>
import { computed } from 'vue';
import { cn } from '@formaui/core';
const props = defineProps({
  modelValue: { default: '' },
  options: { default: () => [] },
  placeholder: { default: 'Select an option' },
  disabled: { default: false },
  size: { default: 'default' },
  class: { default: undefined },
});
const emit = defineEmits(['update:modelValue']);
const classes = computed(() =>
  cn('ui-select__trigger', `ui-select__trigger--size-${props.size}`, props.class),
);
function onChange(event) {
  emit('update:modelValue', event.target.value);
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

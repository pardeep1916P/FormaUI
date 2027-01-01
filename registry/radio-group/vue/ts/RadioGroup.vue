<script setup lang="ts">
import { computed, provide, ref } from 'vue';
import { cn } from '@formaui/core';

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    defaultValue?: string;
    class?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: '',
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const internal = ref(props.defaultValue);
const current = computed(() =>
  props.modelValue !== undefined ? props.modelValue : internal.value,
);

function select(value: string) {
  if (props.modelValue === undefined) internal.value = value;
  emit('update:modelValue', value);
}

provide('formaui-radio-group', { current, select });
const classes = computed(() => cn('ui-radio-group', props.class));
</script>

<template>
  <div role="radiogroup" data-slot="radio-group" :class="classes">
    <slot />
  </div>
</template>

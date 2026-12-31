<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@formaui/core';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    modelValue?: string | number;
    type?: string;
    class?: string;
  }>(),
  {
    modelValue: undefined,
    type: 'text',
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const classes = computed(() => cn('ui-input', props.class));

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
}
</script>

<template>
  <input
    data-slot="input"
    :type="type"
    :value="modelValue"
    :class="classes"
    v-bind="$attrs"
    @input="onInput"
  />
</template>

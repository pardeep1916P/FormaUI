<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@formaui/core';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    class?: string;
  }>(),
  {
    modelValue: undefined,
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const classes = computed(() => cn('ui-textarea', props.class));

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value);
}
</script>

<template>
  <textarea
    data-slot="textarea"
    :value="modelValue"
    :class="classes"
    v-bind="$attrs"
    @input="onInput"
  />
</template>

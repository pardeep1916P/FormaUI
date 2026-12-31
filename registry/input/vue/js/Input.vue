<script setup>
import { computed } from 'vue';
import { cn } from '@formaui/core';
defineOptions({ inheritAttrs: false });
const props = defineProps({
  modelValue: { default: undefined },
  type: { default: 'text' },
  class: { default: undefined },
});
const emit = defineEmits(['update:modelValue']);
const classes = computed(() => cn('ui-input', props.class));
function onInput(event) {
  emit('update:modelValue', event.target.value);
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

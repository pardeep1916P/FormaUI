<script setup lang="ts">
import { computed, ref } from 'vue';
import { Checkbox } from '@formaui/checkbox/vue3';

export type CheckboxExample = 'demo' | 'indeterminate' | 'validation' | 'disabled';

withDefaults(
  defineProps<{
    example?: CheckboxExample;
  }>(),
  {
    example: 'demo',
  },
);

const itemOne = ref(true);
const itemTwo = ref(false);
const accepted = ref(false);

const allChecked = computed(() => itemOne.value && itemTwo.value);
const someChecked = computed(() => (itemOne.value || itemTwo.value) && !allChecked.value);

function toggleAll(next: boolean): void {
  itemOne.value = next;
  itemTwo.value = next;
}
</script>

<template>
  <div v-if="example === 'indeterminate'" class="sc-preview-stack sc-preview-stack--narrow">
    <Checkbox
      label="Select all notifications"
      description="Demonstrates checked, unchecked, and indeterminate states."
      :model-value="allChecked"
      :indeterminate="someChecked"
      @update:model-value="toggleAll"
    />
    <Checkbox v-model="itemOne" label="Release announcements" />
    <Checkbox v-model="itemTwo" label="Security advisories" />
  </div>

  <div v-else-if="example === 'validation'" class="sc-preview-stack sc-preview-stack--narrow">
    <Checkbox
      v-model="accepted"
      label="Accept terms of use"
      required
      :error="!accepted ? 'Please accept the terms before continuing.' : false"
    />
  </div>

  <div v-else-if="example === 'disabled'" class="sc-preview-stack sc-preview-stack--narrow">
    <Checkbox label="Disabled unchecked" disabled />
    <Checkbox label="Disabled checked" default-checked disabled />
  </div>

  <div v-else class="sc-preview-stack sc-preview-stack--narrow">
    <Checkbox
      label="Accept terms and conditions"
      description="You agree to our terms of service and privacy policy."
      default-checked
    />
  </div>
</template>

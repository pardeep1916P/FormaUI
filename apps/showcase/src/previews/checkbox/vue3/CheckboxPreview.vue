<script setup lang="ts">
import { computed, ref } from 'vue';
import { Checkbox } from '@formaui/checkbox/vue3';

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
  <div class="sc-preview-stack">
    <Checkbox
      label="Select all notifications"
      description="Demonstrates checked, unchecked, and indeterminate states."
      :model-value="allChecked"
      :indeterminate="someChecked"
      @update:model-value="toggleAll"
    />
    <Checkbox v-model="itemOne" label="Release announcements" />
    <Checkbox v-model="itemTwo" label="Security advisories" />
    <Checkbox
      v-model="accepted"
      label="Accept terms of use"
      required
      :error="!accepted ? 'Please accept the terms before continuing.' : false"
    />
    <Checkbox label="Disabled unchecked" disabled />
    <Checkbox label="Disabled checked" default-checked disabled />
  </div>
</template>

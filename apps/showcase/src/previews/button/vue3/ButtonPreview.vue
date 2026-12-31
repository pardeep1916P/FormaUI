<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@formaui/button/vue3';
import { ChevronRight, Download, Mail, Plus, Trash2 } from '@lucide/vue';

export type ButtonExample = 'demo' | 'variants' | 'sizes' | 'with-icon' | 'loading' | 'disabled';

withDefaults(
  defineProps<{
    example?: ButtonExample;
  }>(),
  {
    example: 'demo',
  },
);

const isLoading = ref(false);

function triggerLoading(): void {
  isLoading.value = true;
  window.setTimeout(() => {
    isLoading.value = false;
  }, 1200);
}
</script>

<template>
  <div v-if="example === 'variants'" class="sc-preview-row">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive">Destructive</Button>
    <Button variant="link">Link</Button>
  </div>

  <div v-else-if="example === 'sizes'" class="sc-preview-row">
    <Button size="sm" variant="outline">Small</Button>
    <Button size="md" variant="outline">Default</Button>
    <Button size="lg" variant="outline">Large</Button>
    <Button size="icon" variant="outline" aria-label="Add item">
      <Plus aria-hidden="true" />
    </Button>
  </div>

  <div v-else-if="example === 'with-icon'" class="sc-preview-row">
    <Button variant="primary">
      <Mail aria-hidden="true" />
      Login with Email
    </Button>
    <Button variant="outline">
      <Download aria-hidden="true" />
      Export CSV
    </Button>
    <Button variant="destructive">
      <Trash2 aria-hidden="true" />
      Delete
    </Button>
    <Button variant="secondary">
      Continue
      <ChevronRight aria-hidden="true" />
    </Button>
  </div>

  <div v-else-if="example === 'loading'" class="sc-preview-row">
    <Button loading loading-label="Please wait">Please wait</Button>
    <Button
      variant="outline"
      :loading="isLoading"
      loading-label="Saving changes"
      @click="triggerLoading"
    >
      {{ isLoading ? 'Saving...' : 'Click to load' }}
    </Button>
  </div>

  <div v-else-if="example === 'disabled'" class="sc-preview-row">
    <Button disabled>Primary</Button>
    <Button variant="outline" disabled>Outline</Button>
    <Button variant="destructive" disabled>Destructive</Button>
  </div>

  <div v-else class="sc-preview-row">
    <Button variant="primary">Button</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="outline" size="icon" aria-label="Add item">
      <Plus aria-hidden="true" />
    </Button>
  </div>
</template>

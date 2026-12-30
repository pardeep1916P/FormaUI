<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@formaui/button/vue3';

const count = ref(0);
const isLoading = ref(false);

function triggerLoading(): void {
  isLoading.value = true;
  window.setTimeout(() => {
    isLoading.value = false;
  }, 1200);
}
</script>

<template>
  <div class="sc-preview-stack">
    <div>
      <p class="sc-preview-label">Variants</p>
      <div class="sc-preview-row">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
    </div>
    <div>
      <p class="sc-preview-label">Sizes</p>
      <div class="sc-preview-row">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Add item">+</Button>
      </div>
    </div>
    <div>
      <p class="sc-preview-label">Interactive &amp; states</p>
      <div class="sc-preview-row">
        <Button @click="count += 1">Clicked {{ count }} times</Button>
        <Button :loading="isLoading" loading-label="Saving changes" @click="triggerLoading">
          {{ isLoading ? 'Saving…' : 'Simulate loading' }}
        </Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  </div>
</template>

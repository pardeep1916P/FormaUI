<script setup lang="ts">
import { computed, ref } from 'vue';
import { Input } from '@formaui/input/vue3';

const email = ref('');
const emailError = computed(() =>
  email.value.length > 0 && !email.value.includes('@')
    ? 'Enter a valid email address containing @.'
    : false,
);
</script>

<template>
  <div class="sc-preview-grid">
    <Input
      type="text"
      label="Full name"
      placeholder="Ada Lovelace"
      description="Shown on public profile contributions."
    />
    <Input
      v-model="email"
      type="email"
      label="Email address"
      placeholder="name@example.com"
      required
      :error="emailError"
    />
    <Input type="password" label="Password" placeholder="Enter passphrase" />
    <Input type="number" label="Seats" :model-value="4" min="1" max="100" />
    <Input type="search" label="Search components" placeholder="Search…" />
    <Input type="text" label="Read-only token" model-value="fu-readonly-example" readonly />
    <Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
    <Input
      type="text"
      label="Error state"
      model-value="invalid-slug"
      error="Slug may only contain lowercase letters and hyphens."
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Button } from '@formaui/button/vue3';
import { Input } from '@formaui/input/vue3';
import { Search } from '@lucide/vue';

export type InputExample =
  'demo' | 'with-label' | 'validation' | 'with-icon' | 'states' | 'with-button';

withDefaults(
  defineProps<{
    example?: InputExample;
  }>(),
  {
    example: 'demo',
  },
);

const email = ref('');
const subscribed = ref(false);

const emailError = computed(() =>
  email.value.length > 0 && !email.value.includes('@')
    ? 'Please enter a valid email address.'
    : false,
);

function handleSubscribe(): void {
  if (email.value.includes('@')) {
    subscribed.value = true;
  }
}
</script>

<template>
  <div v-if="example === 'with-label'" class="sc-preview-stack sc-preview-stack--narrow">
    <Input
      type="email"
      label="Email address"
      placeholder="name@example.com"
      description="We will never share your email with third parties."
      required
    />
  </div>

  <div v-else-if="example === 'validation'" class="sc-preview-stack sc-preview-stack--narrow">
    <Input
      v-model="email"
      type="email"
      label="Work email"
      placeholder="name@company.com"
      :error="emailError"
      description="Type an invalid address to preview aria-invalid and role=alert."
    />
    <Input
      type="text"
      label="Repository slug"
      model-value="Invalid Slug!"
      error="Use lowercase letters, numbers, and hyphens only."
    />
  </div>

  <div v-else-if="example === 'with-icon'" class="sc-preview-icon-input">
    <Search class="sc-preview-icon-input__icon" :size="16" aria-hidden="true" />
    <Input type="search" label="Search components" hide-label placeholder="Search docs..." />
  </div>

  <div v-else-if="example === 'states'" class="sc-preview-stack sc-preview-stack--narrow">
    <Input type="text" label="Read-only value" model-value="fu-readonly-token" readonly />
    <Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
    <Input type="password" label="Password" placeholder="Enter passphrase" />
    <Input type="number" label="Seats" :model-value="4" min="1" max="100" />
  </div>

  <div v-else-if="example === 'with-button'" class="sc-preview-stack sc-preview-stack--narrow">
    <form class="sc-preview-inline-form" @submit.prevent="handleSubscribe">
      <Input
        v-model="email"
        type="email"
        label="Email"
        hide-label
        placeholder="Email"
        required
        @update:model-value="subscribed = false"
      />
      <Button type="submit" variant="primary">Subscribe</Button>
    </form>
    <p v-if="subscribed" class="sc-preview-note" role="status">
      Subscribed {{ email }} (preview only).
    </p>
  </div>

  <div v-else class="sc-preview-stack sc-preview-stack--narrow">
    <Input type="email" label="Email" hide-label placeholder="Email" />
  </div>
</template>

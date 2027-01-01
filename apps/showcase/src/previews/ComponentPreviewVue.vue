<script setup lang="ts">
import { ref } from 'vue';
import Button from '@registry/button/vue/ts/Button.vue';
import Input from '@registry/input/vue/ts/Input.vue';
import Textarea from '@registry/textarea/vue/ts/Textarea.vue';
import Checkbox from '@registry/checkbox/vue/ts/Checkbox.vue';
import RadioGroup from '@registry/radio-group/vue/ts/RadioGroup.vue';
import RadioGroupItem from '@registry/radio-group/vue/ts/RadioGroupItem.vue';
import Select from '@registry/select/vue/ts/Select.vue';
import Switch from '@registry/switch/vue/ts/Switch.vue';
import Badge from '@registry/badge/vue/ts/Badge.vue';
import Card from '@registry/card/vue/ts/Card.vue';
import Dialog from '@registry/dialog/vue/ts/Dialog.vue';
import DropdownMenu from '@registry/dropdown-menu/vue/ts/DropdownMenu.vue';
import Tooltip from '@registry/tooltip/vue/ts/Tooltip.vue';
import Tabs from '@registry/tabs/vue/ts/Tabs.vue';
import Accordion from '@registry/accordion/vue/ts/Accordion.vue';

defineProps<{
  slug: string;
}>();

const email = ref('');
const message = ref('');
const checked = ref(true);
const radio = ref('comfortable');
const framework = ref('vue');
const toggled = ref(true);
const dialogOpen = ref(false);
</script>

<template>
  <div v-if="slug === 'button'" class="home-stack" style="align-items: center">
    <div class="home-row" style="justify-content: center">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
    <div class="home-row" style="justify-content: center">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Disabled</Button>
    </div>
  </div>

  <div v-else-if="slug === 'input'" class="home-stack" style="width: 100%; max-width: 22rem">
    <div class="home-field">
      <label class="home-label" for="vue-preview-email">Email</label>
      <Input id="vue-preview-email" v-model="email" type="email" placeholder="you@example.com" />
    </div>
    <Input disabled placeholder="Disabled input" />
  </div>

  <div v-else-if="slug === 'textarea'" class="home-field" style="width: 100%; max-width: 24rem">
    <label class="home-label" for="vue-preview-message">Your message</label>
    <Textarea
      id="vue-preview-message"
      v-model="message"
      placeholder="Type your message here."
      rows="3"
    />
  </div>

  <div v-else-if="slug === 'checkbox'" class="home-stack">
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <Checkbox v-model="checked" />
      <span>Accept terms and conditions</span>
    </label>
    <label class="home-row" style="opacity: 0.6; font-size: 0.875rem">
      <Checkbox disabled />
      <span>Disabled checkbox</span>
    </label>
  </div>

  <RadioGroup v-else-if="slug === 'radio-group'" v-model="radio">
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <RadioGroupItem value="default" />
      <span>Default</span>
    </label>
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <RadioGroupItem value="comfortable" />
      <span>Comfortable</span>
    </label>
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <RadioGroupItem value="compact" />
      <span>Compact</span>
    </label>
  </RadioGroup>

  <Select
    v-else-if="slug === 'select'"
    v-model="framework"
    :options="[
      { label: 'Vue / Nuxt', value: 'vue' },
      { label: 'React / Next.js', value: 'react' },
      { label: 'Svelte / SvelteKit', value: 'svelte' },
      { label: 'Angular', value: 'angular' },
      { label: 'SolidJS', value: 'solid' },
    ]"
    style="min-width: 14rem"
  />

  <div v-else-if="slug === 'switch'" class="home-stack">
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <Switch v-model="toggled" />
      <span>Default switch ({{ toggled ? 'On' : 'Off' }})</span>
    </label>
    <label class="home-row" style="cursor: pointer; font-size: 0.875rem">
      <Switch size="sm" :default-checked="true" />
      <span>Small switch</span>
    </label>
  </div>

  <div v-else-if="slug === 'badge'" class="home-row" style="justify-content: center">
    <Badge>Default</Badge>
    <Badge variant="secondary">Secondary</Badge>
    <Badge variant="outline">Outline</Badge>
    <Badge variant="destructive">Destructive</Badge>
    <Badge variant="ghost">Ghost</Badge>
    <Badge variant="link">Link</Badge>
  </div>

  <Card
    v-else-if="slug === 'card'"
    title="Design tokens"
    description="Zero Tailwind CSS required."
    style="width: 100%; max-width: 22rem"
  >
    <p class="home-caption">
      Override <code>--ui-*</code> CSS custom properties at runtime to retheme every component.
    </p>
    <template #footer>
      <Button variant="outline" size="sm">Cancel</Button>
      <Button size="sm">Save</Button>
    </template>
  </Card>

  <Dialog
    v-else-if="slug === 'dialog'"
    v-model:open="dialogOpen"
    title="Edit profile"
    description="Make changes to your workspace profile. Press Escape or click outside to close."
  >
    <template #trigger="{ open }">
      <Button variant="outline" @click="open">Open dialog</Button>
    </template>
    <div class="home-field">
      <label class="home-label" for="vue-dlg-name">Display name</label>
      <Input id="vue-dlg-name" model-value="FormaUI" />
    </div>
    <template #footer="{ close }">
      <Button variant="outline" @click="close">Close</Button>
      <Button @click="close">Save changes</Button>
    </template>
  </Dialog>

  <DropdownMenu
    v-else-if="slug === 'dropdown-menu'"
    label="Workspace"
    :items="[
      { label: 'Profile', shortcut: '⇧⌘P' },
      { label: 'Settings', shortcut: '⌘,' },
      { label: 'Delete workspace', destructive: true },
    ]"
  >
    <template #trigger="{ toggle }">
      <Button variant="outline" @click="toggle">Open menu</Button>
    </template>
  </DropdownMenu>

  <Tooltip v-else-if="slug === 'tooltip'" text="Zero Tailwind required">
    <Button variant="outline">Hover or focus me</Button>
  </Tooltip>

  <Tabs
    v-else-if="slug === 'tabs'"
    default-value="account"
    :tabs="[
      {
        value: 'account',
        label: 'Account',
        content: 'Manage display name, email, and avatar settings.',
      },
      { value: 'security', label: 'Security', content: 'Configure passwords and active sessions.' },
      { value: 'tokens', label: 'Tokens', content: 'Tune --ui-radius and --ui-color-* values.' },
    ]"
    style="width: 100%; max-width: 24rem"
  />

  <Accordion
    v-else-if="slug === 'accordion'"
    default-value="item-1"
    :items="[
      {
        value: 'item-1',
        trigger: 'Does it require Tailwind CSS?',
        content:
          'No. FormaUI compiles SCSS + BEM (.ui-*) to standalone CSS backed by --ui-* tokens.',
      },
      {
        value: 'item-2',
        trigger: 'Does it support JavaScript?',
        content: 'Yes. Valid JS SFCs and JSX files are AST-generated from canonical TS sources.',
      },
    ]"
    style="width: 100%; max-width: 26rem"
  />
</template>

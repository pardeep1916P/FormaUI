export interface ComponentPropDoc {
  name: string;
  type: string;
  defaultValue: string;
  notes: string;
}

export interface ComponentExampleMeta {
  id: string;
  title: string;
  description: string;
  reactCode: string;
  vueCode: string;
}

export interface ComponentShowcaseMeta {
  slug: 'button' | 'input' | 'checkbox' | 'dialog';
  name: string;
  summary: string;
  status: string;
  plannedCli: string;
  classes: string[];
  tokens: string[];
  props: ComponentPropDoc[];
  frameworkDifferences: string[];
  accessibility: string[];
  provenance: string;
  usageReact: string;
  usageVue: string;
  heroReactCode: string;
  heroVueCode: string;
  examples: ComponentExampleMeta[];
}

export const SHOWCASE_COMPONENTS: ComponentShowcaseMeta[] = [
  {
    slug: 'button',
    name: 'Button',
    summary: 'Displays a button or action trigger with 6 variants, 4 sizes, icons, and loading.',
    status: 'v0.1 alpha',
    plannedCli: 'forma add button',
    classes: [
      '.fu-button',
      '.fu-button--primary | secondary | outline | ghost | destructive | link',
      '.fu-button--sm | md | lg | icon',
      '.fu-button--loading',
      '.fu-button__spinner',
      '.fu-button__label',
    ],
    tokens: [
      '--fu-color-primary',
      '--fu-color-secondary',
      '--fu-color-destructive',
      '--fu-color-border',
      '--fu-color-focus-ring',
      '--fu-radius-md',
    ],
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'",
        defaultValue: "'primary'",
        notes: 'Controls visual emphasis.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'icon'",
        defaultValue: "'md'",
        notes: 'Supply aria-label when size is icon.',
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        defaultValue: "'button'",
        notes: 'Defaults to button to prevent accidental form submits.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Applies native disabled attribute.',
      },
      {
        name: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Sets aria-busy="true", disables activation, renders spinner.',
      },
      {
        name: 'loadingLabel',
        type: 'string',
        defaultValue: "'Loading'",
        notes: 'Screen-reader-only text rendered while loading.',
      },
    ],
    frameworkDifferences: [
      'React uses forwardRef<HTMLButtonElement, ButtonProps>, className, and children.',
      'Vue 3 uses native attribute inheritance on root <button> and default <slot />.',
    ],
    accessibility: [
      'Native <button> with Enter and Space keyboard activation.',
      'Decorative spinner uses aria-hidden="true" and respects prefers-reduced-motion.',
      'Screen-reader-only loading text announces status while busy.',
    ],
    provenance:
      'Visual proportions adapted from shadcn/ui new-york-v4 (MIT License, Copyright (c) shadcn), reimplemented in standalone SCSS/CSS without Tailwind CSS or Radix UI.',
    usageReact: `import { Button } from '@formaui/button/react';
import '@formaui/styles/css';
import '@formaui/button/styles/css';

export function Example() {
  return <Button variant="outline">Button</Button>;
}`,
    usageVue: `<script setup lang="ts">
import { Button } from '@formaui/button/vue3';
import '@formaui/styles/css';
import '@formaui/button/styles/css';
</script>

<template>
  <Button variant="outline">Button</Button>
</template>`,
    heroReactCode: `import { Button } from '@formaui/button/react';
import { Plus } from 'lucide-react';

export function ButtonDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.625rem' }}>
      <Button variant="primary">Button</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="outline" size="icon" aria-label="Add item">
        <Plus aria-hidden="true" />
      </Button>
    </div>
  );
}`,
    heroVueCode: `<script setup lang="ts">
import { Button } from '@formaui/button/vue3';
import { Plus } from '@lucide/vue';
</script>

<template>
  <div style="display: flex; gap: 0.625rem">
    <Button variant="primary">Button</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="outline" size="icon" aria-label="Add item">
      <Plus aria-hidden="true" />
    </Button>
  </div>
</template>`,
    examples: [
      {
        id: 'variants',
        title: 'Variants',
        description: 'All six visual emphasis levels using semantic --fu-* tokens.',
        reactCode: `<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
        vueCode: `<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
      },
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Small, default, large, and square icon-only sizing.',
        reactCode: `<Button size="sm" variant="outline">Small</Button>
<Button size="md" variant="outline">Default</Button>
<Button size="lg" variant="outline">Large</Button>
<Button size="icon" variant="outline" aria-label="Add item">
  <Plus aria-hidden="true" />
</Button>`,
        vueCode: `<Button size="sm" variant="outline">Small</Button>
<Button size="md" variant="outline">Default</Button>
<Button size="lg" variant="outline">Large</Button>
<Button size="icon" variant="outline" aria-label="Add item">
  <Plus aria-hidden="true" />
</Button>`,
      },
      {
        id: 'with-icon',
        title: 'With Icon',
        description: 'Icons placed inside Button automatically size to 16px and align cleanly.',
        reactCode: `<Button variant="primary">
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
</Button>`,
        vueCode: `<Button variant="primary">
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
</Button>`,
      },
      {
        id: 'loading',
        title: 'Loading',
        description:
          'Applies aria-busy="true", native disabled, a reduced-motion spinner, and SR-only label.',
        reactCode: `<Button loading loadingLabel="Please wait">
  Please wait
</Button>`,
        vueCode: `<Button loading loading-label="Please wait">
  Please wait
</Button>`,
      },
      {
        id: 'disabled',
        title: 'Disabled',
        description: 'Uses native disabled attribute to block pointer and keyboard activation.',
        reactCode: `<Button disabled>Primary</Button>
<Button variant="outline" disabled>Outline</Button>
<Button variant="destructive" disabled>Destructive</Button>`,
        vueCode: `<Button disabled>Primary</Button>
<Button variant="outline" disabled>Outline</Button>
<Button variant="destructive" disabled>Destructive</Button>`,
      },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    summary: 'Displays a form input field with label, description, and accessible error messaging.',
    status: 'v0.1 alpha',
    plannedCli: 'forma add input',
    classes: [
      '.fu-input-field',
      '.fu-input-field__label',
      '.fu-input-field__control',
      '.fu-input-field__description',
      '.fu-input-field__error',
      '.fu-input-field--error | disabled | readonly',
    ],
    tokens: [
      '--fu-color-surface',
      '--fu-color-border',
      '--fu-color-border-strong',
      '--fu-color-focus-ring',
      '--fu-color-error',
      '--fu-radius-md',
    ],
    props: [
      {
        name: 'type',
        type: "'text' | 'email' | 'password' | 'number' | 'search'",
        defaultValue: "'text'",
        notes: 'Native HTML input type.',
      },
      {
        name: 'label / hideLabel',
        type: 'string / boolean',
        defaultValue: 'undefined / false',
        notes: 'Associates <label> to <input> with optional SR-only visibility.',
      },
      {
        name: 'description',
        type: 'string',
        defaultValue: 'undefined',
        notes: 'Linked via aria-describedby.',
      },
      {
        name: 'error',
        type: 'string | boolean',
        defaultValue: 'false',
        notes: 'Sets aria-invalid="true"; strings render role="alert" message.',
      },
      {
        name: 'required / disabled / readOnly',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Vue uses lowercase readonly prop.',
      },
      {
        name: 'placeholder',
        type: 'string',
        defaultValue: 'undefined',
        notes: 'Native placeholder attribute.',
      },
    ],
    frameworkDifferences: [
      'React supports value/onChange and defaultValue; className targets <input>, wrapperClassName targets outer field.',
      'Vue 3 uses v-model (modelValue / update:modelValue) and inheritAttrs: false to forward attributes to <input>.',
    ],
    accessibility: [
      'Programmatic label, description, and error association via useId() and aria-describedby.',
      'String errors render inside <p role="alert"> and pair color with border and text.',
      'Uses 16px font size on mobile to avoid iOS Safari focus auto-zoom, scaling to 14px on desktop.',
    ],
    provenance:
      'Visual proportions adapted from shadcn/ui new-york-v4 (MIT License, Copyright (c) shadcn), extended with built-in accessible labeling and error wiring in standalone SCSS/CSS.',
    usageReact: `import { Input } from '@formaui/input/react';
import '@formaui/styles/css';
import '@formaui/input/styles/css';

export function Example() {
  return <Input type="email" label="Email" placeholder="name@example.com" />;
}`,
    usageVue: `<script setup lang="ts">
import { Input } from '@formaui/input/vue3';
import '@formaui/styles/css';
import '@formaui/input/styles/css';
</script>

<template>
  <Input type="email" label="Email" placeholder="name@example.com" />
</template>`,
    heroReactCode: `<Input type="email" label="Email" hideLabel placeholder="Email" />`,
    heroVueCode: `<Input type="email" label="Email" hide-label placeholder="Email" />`,
    examples: [
      {
        id: 'with-label',
        title: 'With Label & Description',
        description: 'Links helper text automatically through aria-describedby.',
        reactCode: `<Input
  type="email"
  label="Email address"
  placeholder="name@example.com"
  description="We will never share your email with third parties."
  required
/>`,
        vueCode: `<Input
  type="email"
  label="Email address"
  placeholder="name@example.com"
  description="We will never share your email with third parties."
  required
/>`,
      },
      {
        id: 'validation',
        title: 'Validation & Error',
        description: 'Sets aria-invalid="true" and announces error text inside role="alert".',
        reactCode: `<Input
  type="email"
  label="Work email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={email && !email.includes('@') ? 'Please enter a valid email address.' : false}
/>`,
        vueCode: `<Input
  v-model="email"
  type="email"
  label="Work email"
  :error="email && !email.includes('@') ? 'Please enter a valid email address.' : false"
/>`,
      },
      {
        id: 'with-icon',
        title: 'With Search Icon',
        description: 'Compose with any icon library using a simple positioned wrapper.',
        reactCode: `<div className="search-field">
  <Search size={16} aria-hidden="true" />
  <Input type="search" label="Search components" hideLabel placeholder="Search docs..." />
</div>`,
        vueCode: `<div class="search-field">
  <Search :size="16" aria-hidden="true" />
  <Input type="search" label="Search components" hide-label placeholder="Search docs..." />
</div>`,
      },
      {
        id: 'states',
        title: 'States & Input Types',
        description: 'Supports read-only, disabled, password, and number inputs cleanly.',
        reactCode: `<Input type="text" label="Read-only value" defaultValue="fu-readonly-token" readOnly />
<Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
<Input type="password" label="Password" placeholder="Enter passphrase" />
<Input type="number" label="Seats" defaultValue="4" min={1} max={100} />`,
        vueCode: `<Input type="text" label="Read-only value" model-value="fu-readonly-token" readonly />
<Input type="text" label="Disabled field" placeholder="Unavailable" disabled />
<Input type="password" label="Password" placeholder="Enter passphrase" />
<Input type="number" label="Seats" :model-value="4" min="1" max="100" />`,
      },
      {
        id: 'with-button',
        title: 'With Button',
        description: 'Responsive inline form that stacks smoothly on narrow screens.',
        reactCode: `<form onSubmit={handleSubscribe}>
  <Input type="email" label="Email" hideLabel placeholder="Email" required />
  <Button type="submit" variant="primary">Subscribe</Button>
</form>`,
        vueCode: `<form @submit.prevent="handleSubscribe">
  <Input v-model="email" type="email" label="Email" hide-label placeholder="Email" required />
  <Button type="submit" variant="primary">Subscribe</Button>
</form>`,
      },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    summary: 'Binary and tri-state checkbox preserving native input semantics and form behavior.',
    status: 'v0.1 alpha',
    plannedCli: 'forma add checkbox',
    classes: [
      '.fu-checkbox',
      '.fu-checkbox__row',
      '.fu-checkbox__control',
      '.fu-checkbox__input',
      '.fu-checkbox__indicator',
      '.fu-checkbox--checked | indeterminate | disabled | error',
    ],
    tokens: [
      '--fu-color-primary',
      '--fu-color-primary-fg',
      '--fu-color-border-strong',
      '--fu-color-focus-ring',
      '--fu-color-error',
      '--fu-radius-sm',
    ],
    props: [
      {
        name: 'checked / modelValue',
        type: 'boolean',
        defaultValue: 'undefined',
        notes: 'Controlled state (uncontrolled if omitted).',
      },
      {
        name: 'defaultChecked',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Initial state when uncontrolled.',
      },
      {
        name: 'indeterminate',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Sets DOM input.indeterminate and aria-checked="mixed".',
      },
      {
        name: 'disabled / required',
        type: 'boolean',
        defaultValue: 'false',
        notes: 'Native HTML checkbox attributes.',
      },
      {
        name: 'label / description / error',
        type: 'string / string | boolean',
        defaultValue: 'undefined / false',
        notes: 'Linked via label for/id and aria-describedby.',
      },
    ],
    frameworkDifferences: [
      'React uses checked + onCheckedChange/onChange and merges forwarded ref with internal indeterminate ref.',
      'Vue 3 uses v-model (modelValue / update:modelValue) plus @change and inheritAttrs: false.',
    ],
    accessibility: [
      'Keeps native <input type="checkbox"> overlaid with opacity: 0 (never display: none).',
      'Space key, label click, and native form submission work automatically.',
      'Indeterminate updates both DOM property and aria-checked="mixed".',
    ],
    provenance:
      'Visual proportions adapted from shadcn/ui new-york-v4 (MIT License, Copyright (c) shadcn), preserving native checkbox semantics with tri-state indeterminate support.',
    usageReact: `import { Checkbox } from '@formaui/checkbox/react';
import '@formaui/styles/css';
import '@formaui/checkbox/styles/css';

export function Example() {
  return <Checkbox label="Accept terms and conditions" />;
}`,
    usageVue: `<script setup lang="ts">
import { Checkbox } from '@formaui/checkbox/vue3';
import '@formaui/styles/css';
import '@formaui/checkbox/styles/css';
</script>

<template>
  <Checkbox label="Accept terms and conditions" />
</template>`,
    heroReactCode: `<Checkbox
  label="Accept terms and conditions"
  description="You agree to our terms of service and privacy policy."
  defaultChecked
/>`,
    heroVueCode: `<Checkbox
  label="Accept terms and conditions"
  description="You agree to our terms of service and privacy policy."
  default-checked
/>`,
    examples: [
      {
        id: 'indeterminate',
        title: 'Indeterminate',
        description: 'Parent checkbox reflects partial selection using DOM indeterminate state.',
        reactCode: `<Checkbox
  label="Select all notifications"
  checked={allChecked}
  indeterminate={someChecked}
  onCheckedChange={(next) => setItems([next, next])}
/>`,
        vueCode: `<Checkbox
  label="Select all notifications"
  :model-value="allChecked"
  :indeterminate="someChecked"
  @update:model-value="toggleAll"
/>`,
      },
      {
        id: 'validation',
        title: 'Required & Error',
        description: 'Displays an accessible inline error alert when unchecked.',
        reactCode: `<Checkbox
  label="Accept terms of use"
  required
  checked={accepted}
  onCheckedChange={setAccepted}
  error={!accepted ? 'Please accept the terms before continuing.' : false}
/>`,
        vueCode: `<Checkbox
  v-model="accepted"
  label="Accept terms of use"
  required
  :error="!accepted ? 'Please accept the terms before continuing.' : false"
/>`,
      },
      {
        id: 'disabled',
        title: 'Disabled',
        description: 'Prevents toggling while keeping checked state visibly clear.',
        reactCode: `<Checkbox label="Disabled unchecked" disabled />
<Checkbox label="Disabled checked" defaultChecked disabled />`,
        vueCode: `<Checkbox label="Disabled unchecked" disabled />
<Checkbox label="Disabled checked" default-checked disabled />`,
      },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    summary:
      'Accessible modal dialog built on native HTML <dialog> with zero external runtime dependencies.',
    status: 'v0.1 alpha',
    plannedCli: 'forma add dialog',
    classes: [
      '.fu-dialog',
      '.fu-dialog__surface',
      '.fu-dialog__close',
      '.fu-dialog__header',
      '.fu-dialog__title',
      '.fu-dialog__description',
      '.fu-dialog__body',
      '.fu-dialog__footer',
    ],
    tokens: [
      '--fu-color-surface',
      '--fu-color-border',
      '--fu-color-backdrop',
      '--fu-color-focus-ring',
      '--fu-radius-lg',
      '--fu-shadow-lg',
    ],
    props: [
      {
        name: 'open / defaultOpen',
        type: 'boolean',
        defaultValue: 'undefined / false',
        notes: 'Controlled via onOpenChange (React) or v-model:open (Vue 3).',
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
        defaultValue: 'true',
        notes: 'Controlled cancel event handler on native <dialog>.',
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
        defaultValue: 'true',
        notes: 'Drag-safe pointerdown + click target check.',
      },
      {
        name: 'showCloseButton',
        type: 'boolean',
        defaultValue: 'true',
        notes: 'Renders accessible top-right close button.',
      },
      {
        name: 'closeLabel',
        type: 'string',
        defaultValue: "'Close dialog'",
        notes: 'Accessible label for icon close button.',
      },
    ],
    frameworkDifferences: [
      'React uses React Context and open + onOpenChange.',
      'Vue 3 uses provide/inject InjectionKey and v-model:open (open + update:open).',
    ],
    accessibility: [
      'Uses native dialog.showModal() for top-layer stacking, inert background, and Tab focus trapping.',
      'Intercepts cancel event so Escape stays synchronized with controlled state.',
      'Footer stacks vertically on small phones and aligns right on wider screens.',
    ],
    provenance:
      'Compound anatomy and spacing adapted from shadcn/ui new-york-v4 (MIT License, Copyright (c) shadcn), built on native HTML <dialog> with zero Radix UI dependency.',
    usageReact: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@formaui/dialog/react';`,
    usageVue: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@formaui/dialog/vue3';`,
    heroReactCode: `<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger className="fu-button fu-button--outline fu-button--md">
    Edit Profile
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you are done.
      </DialogDescription>
    </DialogHeader>
    <DialogBody>
      <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
    </DialogBody>
    <DialogFooter>
      <DialogClose className="fu-button fu-button--outline fu-button--md">Cancel</DialogClose>
      <Button variant="primary" onClick={() => setOpen(false)}>Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    heroVueCode: `<Dialog v-model:open="open">
  <DialogTrigger class="fu-button fu-button--outline fu-button--md">
    Edit Profile
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you are done.
      </DialogDescription>
    </DialogHeader>
    <DialogBody>
      <Input v-model="name" label="Name" />
      <Input v-model="username" label="Username" />
    </DialogBody>
    <DialogFooter>
      <DialogClose class="fu-button fu-button--outline fu-button--md">Cancel</DialogClose>
      <Button variant="primary" @click="open = false">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    examples: [
      {
        id: 'destructive',
        title: 'Destructive Confirmation',
        description: 'Controlled confirmation dialog paired with destructive Button actions.',
        reactCode: `<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger className="fu-button fu-button--destructive fu-button--md">
    <Trash2 aria-hidden="true" />
    Delete project
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete project?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="destructive" onClick={() => setOpen(false)}>Confirm delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
        vueCode: `<Dialog v-model:open="open">
  <DialogTrigger class="fu-button fu-button--destructive fu-button--md">
    <Trash2 aria-hidden="true" />
    Delete project
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete project?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" @click="open = false">Cancel</Button>
      <Button variant="destructive" @click="open = false">Confirm delete</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
      {
        id: 'locked',
        title: 'Custom Close Policy',
        description: 'Disable backdrop dismissal and the corner close icon for explicit choices.',
        reactCode: `<Dialog>
  <DialogTrigger className="fu-button fu-button--outline fu-button--md">
    Open persistent dialog
  </DialogTrigger>
  <DialogContent closeOnBackdrop={false} showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Unsaved changes</DialogTitle>
      <DialogDescription>Choose an explicit action below.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose className="fu-button fu-button--outline fu-button--md">Discard</DialogClose>
      <DialogClose className="fu-button fu-button--primary fu-button--md">Keep editing</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
        vueCode: `<Dialog>
  <DialogTrigger class="fu-button fu-button--outline fu-button--md">
    Open persistent dialog
  </DialogTrigger>
  <DialogContent :close-on-backdrop="false" :show-close-button="false">
    <DialogHeader>
      <DialogTitle>Unsaved changes</DialogTitle>
      <DialogDescription>Choose an explicit action below.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose class="fu-button fu-button--outline fu-button--md">Discard</DialogClose>
      <DialogClose class="fu-button fu-button--primary fu-button--md">Keep editing</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
    ],
  },
];

export function getComponentMeta(slug: string): ComponentShowcaseMeta | undefined {
  return SHOWCASE_COMPONENTS.find((item) => item.slug === slug);
}

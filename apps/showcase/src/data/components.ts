export interface ComponentPropDoc {
  name: string;
  type: string;
  defaultValue: string;
  notes: string;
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
  reactCode: string;
  vueCode: string;
}

export const SHOWCASE_COMPONENTS: ComponentShowcaseMeta[] = [
  {
    slug: 'button',
    name: 'Button',
    summary: 'Accessible semantic action button with 6 variants, 4 sizes, and loading state.',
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
      'Original FormaUI implementation inspired by shadcn/ui button ergonomics. No upstream source files copied.',
    reactCode: `import { Button } from '@formaui/button/react';
import '@formaui/styles/css';
import '@formaui/button/styles/css';

export function Actions() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button variant="primary">Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete</Button>
      <Button loading loadingLabel="Saving">Saving</Button>
    </div>
  );
}`,
    vueCode: `<script setup lang="ts">
import { Button } from '@formaui/button/vue3';
import '@formaui/styles/css';
import '@formaui/button/styles/css';
</script>

<template>
  <div style="display: flex; gap: 0.5rem">
    <Button variant="primary">Save changes</Button>
    <Button variant="outline">Cancel</Button>
    <Button variant="destructive">Delete</Button>
    <Button loading loading-label="Saving">Saving</Button>
  </div>
</template>`,
  },
  {
    slug: 'input',
    name: 'Input',
    summary: 'Accessible text-entry control with label, description, and validation messaging.',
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
      'Vue 3.5+ is required for built-in useId() when callers omit id.',
    ],
    provenance:
      'Original FormaUI implementation inspired by shadcn/ui input ergonomics and WAI-ARIA labeling guidance.',
    reactCode: `import { useState } from 'react';
import { Input } from '@formaui/input/react';
import '@formaui/styles/css';
import '@formaui/input/styles/css';

export function EmailField() {
  const [email, setEmail] = useState('');
  const error = email && !email.includes('@') ? 'Enter a valid email address.' : false;

  return (
    <Input
      type="email"
      label="Email address"
      placeholder="name@example.com"
      description="We never share your email."
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={error}
      required
    />
  );
}`,
    vueCode: `<script setup lang="ts">
import { computed, ref } from 'vue';
import { Input } from '@formaui/input/vue3';
import '@formaui/styles/css';
import '@formaui/input/styles/css';

const email = ref('');
const error = computed(() =>
  email.value && !email.value.includes('@') ? 'Enter a valid email address.' : false,
);
</script>

<template>
  <Input
    v-model="email"
    type="email"
    label="Email address"
    placeholder="name@example.com"
    description="We never share your email."
    :error="error"
    required
  />
</template>`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    summary:
      'Binary and indeterminate checkbox preserving native input semantics and form behavior.',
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
      'Original FormaUI implementation inspired by shadcn/ui checkbox styling and WAI-ARIA tri-state semantics.',
    reactCode: `import { useState } from 'react';
import { Checkbox } from '@formaui/checkbox/react';
import '@formaui/styles/css';
import '@formaui/checkbox/styles/css';

export function TermsField() {
  const [accepted, setAccepted] = useState(false);

  return (
    <Checkbox
      label="Accept terms and conditions"
      description="You agree to our terms of service and privacy policy."
      checked={accepted}
      onCheckedChange={setAccepted}
      required
    />
  );
}`,
    vueCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from '@formaui/checkbox/vue3';
import '@formaui/styles/css';
import '@formaui/checkbox/styles/css';

const accepted = ref(false);
</script>

<template>
  <Checkbox
    v-model="accepted"
    label="Accept terms and conditions"
    description="You agree to our terms of service and privacy policy."
    required
  />
</template>`,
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
      'Restores previously focused element and body scroll lock on close/unmount.',
    ],
    provenance:
      'Original FormaUI implementation inspired by shadcn/ui compound dialog anatomy, built on native HTML <dialog>.',
    reactCode: `import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@formaui/dialog/react';

export function ConfirmModal() {
  return (
    <Dialog>
      <DialogTrigger className="fu-button fu-button--outline fu-button--md">
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose className="fu-button fu-button--primary fu-button--md">
            Save changes
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
    vueCode: `<script setup lang="ts">
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@formaui/dialog/vue3';
</script>

<template>
  <Dialog>
    <DialogTrigger class="fu-button fu-button--outline fu-button--md">
      Edit profile
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Make changes to your profile here.</DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose class="fu-button fu-button--primary fu-button--md">
          Save changes
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>`,
  },
];

export function getComponentMeta(slug: string): ComponentShowcaseMeta | undefined {
  return SHOWCASE_COMPONENTS.find((item) => item.slug === slug);
}

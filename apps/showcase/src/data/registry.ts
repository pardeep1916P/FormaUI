import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { cwd } from 'node:process';

const currentDir = cwd();
const ROOT = existsSync(join(currentDir, 'registry')) ? currentDir : resolve(currentDir, '../..');

export interface RegistryMetadata {
  name: string;
  title: string;
  version: string;
  category: 'foundational' | 'interactive' | 'advanced';
  description: string;
  bemBlock: string;
  license: string;
  attribution: {
    source: string;
    license: string;
    copyright: string;
  };
  dependencies: string[];
  registryDependencies: string[];
  styles: {
    scss: string;
    css: string;
  };
  frameworks: Record<
    string,
    {
      status: string;
      ts?: string;
      js?: string;
      adapter?: string;
    }
  >;
}

export interface ComponentEntry extends RegistryMetadata {
  usageReact: string;
  usageVue: string;
}

export const COMPONENT_SLUGS = [
  'accordion',
  'badge',
  'button',
  'card',
  'checkbox',
  'dialog',
  'dropdown-menu',
  'input',
  'radio-group',
  'select',
  'switch',
  'tabs',
  'textarea',
  'tooltip',
] as const;

export type ComponentSlug = (typeof COMPONENT_SLUGS)[number];

const USAGE_MAP: Record<ComponentSlug, { react: string; vue: string }> = {
  button: {
    react: `import { Button } from '@/components/ui/button/button';

<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
    vue: `<script setup>
import Button from '@/components/ui/button/Button.vue';
</script>

<template>
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive">Destructive</Button>
  <Button variant="link">Link</Button>
</template>`,
  },
  input: {
    react: `import { Input } from '@/components/ui/input/input';

<Input type="email" placeholder="you@example.com" />`,
    vue: `<script setup>
import Input from '@/components/ui/input/Input.vue';
</script>

<template>
  <Input type="email" placeholder="you@example.com" />
</template>`,
  },
  textarea: {
    react: `import { Textarea } from '@/components/ui/textarea/textarea';

<Textarea placeholder="Type your message here." rows={3} />`,
    vue: `<script setup>
import Textarea from '@/components/ui/textarea/Textarea.vue';
</script>

<template>
  <Textarea placeholder="Type your message here." rows="3" />
</template>`,
  },
  checkbox: {
    react: `import { Checkbox } from '@/components/ui/checkbox/checkbox';

<Checkbox defaultChecked />`,
    vue: `<script setup>
import Checkbox from '@/components/ui/checkbox/Checkbox.vue';
</script>

<template>
  <Checkbox :default-checked="true" />
</template>`,
  },
  'radio-group': {
    react: `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group/radio-group';

<RadioGroup defaultValue="comfortable">
  <RadioGroupItem value="default" />
  <RadioGroupItem value="comfortable" />
  <RadioGroupItem value="compact" />
</RadioGroup>`,
    vue: `<script setup>
import RadioGroup from '@/components/ui/radio-group/RadioGroup.vue';
import RadioGroupItem from '@/components/ui/radio-group/RadioGroupItem.vue';
</script>

<template>
  <RadioGroup default-value="comfortable">
    <RadioGroupItem value="default" />
    <RadioGroupItem value="comfortable" />
    <RadioGroupItem value="compact" />
  </RadioGroup>
</template>`,
  },
  select: {
    react: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select/select';

<Select defaultValue="react">
  <SelectTrigger>
    <SelectValue placeholder="Choose a framework" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="react">React / Next.js</SelectItem>
    <SelectItem value="vue">Vue / Nuxt</SelectItem>
    <SelectItem value="svelte">Svelte / SvelteKit</SelectItem>
  </SelectContent>
</Select>`,
    vue: `<script setup>
import Select from '@/components/ui/select/Select.vue';
</script>

<template>
  <Select
    model-value="vue"
    :options="[
      { label: 'Vue / Nuxt', value: 'vue' },
      { label: 'React / Next.js', value: 'react' },
    ]"
  />
</template>`,
  },
  switch: {
    react: `import { Switch } from '@/components/ui/switch/switch';

<Switch defaultChecked />`,
    vue: `<script setup>
import Switch from '@/components/ui/switch/Switch.vue';
</script>

<template>
  <Switch :default-checked="true" />
</template>`,
  },
  badge: {
    react: `import { Badge } from '@/components/ui/badge/badge';

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>`,
    vue: `<script setup>
import Badge from '@/components/ui/badge/Badge.vue';
</script>

<template>
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="destructive">Destructive</Badge>
</template>`,
  },
  card: {
    react: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card/card';

<Card>
  <CardHeader>
    <CardTitle>Design tokens</CardTitle>
    <CardDescription>Zero Tailwind CSS required.</CardDescription>
  </CardHeader>
  <CardContent>Override --ui-* CSS custom properties.</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>`,
    vue: `<script setup>
import Card from '@/components/ui/card/Card.vue';
</script>

<template>
  <Card title="Design tokens" description="Zero Tailwind CSS required.">
    Override --ui-* CSS custom properties.
    <template #footer>Footer actions</template>
  </Card>
</template>`,
  },
  dialog: {
    react: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog/dialog';

<Dialog>
  <DialogTrigger>Open dialog</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Changes save automatically.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    vue: `<script setup>
import Dialog from '@/components/ui/dialog/Dialog.vue';
</script>

<template>
  <Dialog title="Edit profile" description="Changes save automatically.">
    <template #trigger="{ open }">
      <button @click="open">Open dialog</button>
    </template>
  </Dialog>
</template>`,
  },
  'dropdown-menu': {
    react: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu/dropdown-menu';

<DropdownMenu>
  <DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    vue: `<script setup>
import DropdownMenu from '@/components/ui/dropdown-menu/DropdownMenu.vue';
</script>

<template>
  <DropdownMenu
    label="Workspace"
    :items="[{ label: 'Profile' }, { label: 'Settings' }]"
  >
    <template #trigger="{ toggle }">
      <button @click="toggle">Open menu</button>
    </template>
  </DropdownMenu>
</template>`,
  },
  tooltip: {
    react: `import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip/tooltip';

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>Hover me</TooltipTrigger>
    <TooltipContent>Zero Tailwind required</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    vue: `<script setup>
import Tooltip from '@/components/ui/tooltip/Tooltip.vue';
</script>

<template>
  <Tooltip text="Zero Tailwind required">
    <button>Hover me</button>
  </Tooltip>
</template>`,
  },
  tabs: {
    react: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs/tabs';

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Profile preferences.</TabsContent>
  <TabsContent value="security">Keys and sessions.</TabsContent>
</Tabs>`,
    vue: `<script setup>
import Tabs from '@/components/ui/tabs/Tabs.vue';
</script>

<template>
  <Tabs
    default-value="account"
    :tabs="[
      { value: 'account', label: 'Account', content: 'Profile preferences.' },
      { value: 'security', label: 'Security', content: 'Keys and sessions.' },
    ]"
  />
</template>`,
  },
  accordion: {
    react: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion/accordion';

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Does it require Tailwind?</AccordionTrigger>
    <AccordionContent>No. Compiled SCSS + BEM CSS only.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    vue: `<script setup>
import Accordion from '@/components/ui/accordion/Accordion.vue';
</script>

<template>
  <Accordion
    :items="[
      {
        value: 'item-1',
        trigger: 'Does it require Tailwind?',
        content: 'No. Compiled SCSS + BEM CSS only.',
      },
    ]"
  />
</template>`,
  },
};

export function loadAllComponents(): ComponentEntry[] {
  return COMPONENT_SLUGS.map((slug) => loadComponent(slug));
}

export function loadComponent(slug: ComponentSlug): ComponentEntry {
  const dir = join(ROOT, 'registry', slug);
  const meta = JSON.parse(readFileSync(join(dir, 'metadata.json'), 'utf8')) as RegistryMetadata;

  return {
    ...meta,
    usageReact: USAGE_MAP[slug].react,
    usageVue: USAGE_MAP[slug].vue,
  };
}

export function buildComponentMarkdown(comp: ComponentEntry): string {
  return [
    `# ${comp.title}`,
    '',
    comp.description,
    '',
    `- **Category:** ${comp.category}`,
    `- **BEM Block:** \`.${comp.bemBlock}\``,
    `- **Dependencies (React):** ${comp.dependencies.length ? comp.dependencies.join(', ') : 'none'}`,
    `- **Dependencies (Vue):** none`,
    '',
    '## React Usage (TSX / JSX)',
    '',
    '```tsx',
    comp.usageReact,
    '```',
    '',
    '## Vue Usage (TS / JS SFC)',
    '',
    '```vue',
    comp.usageVue,
    '```',
  ].join('\n');
}

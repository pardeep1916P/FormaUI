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
  tsSource: string;
  jsSource: string;
  scssSource: string;
  cssSource: string;
  usageTs: string;
  usageJs: string;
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

const USAGE_MAP: Record<ComponentSlug, { ts: string; js: string }> = {
  button: {
    ts: `import { Button } from '@/components/ui/button/button';

export function ButtonDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`,
    js: `import { Button } from '@/components/ui/button/button';

export function ButtonDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`,
  },
  input: {
    ts: `import { Input } from '@/components/ui/input/input';

export function InputDemo() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '22rem' }}>
      <label htmlFor="email">Email</label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}`,
    js: `import { Input } from '@/components/ui/input/input';

export function InputDemo() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', maxWidth: '22rem' }}>
      <label htmlFor="email">Email</label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}`,
  },
  textarea: {
    ts: `import { Textarea } from '@/components/ui/textarea/textarea';

export function TextareaDemo() {
  return <Textarea placeholder="Type your message here." rows={3} />;
}`,
    js: `import { Textarea } from '@/components/ui/textarea/textarea';

export function TextareaDemo() {
  return <Textarea placeholder="Type your message here." rows={3} />;
}`,
  },
  checkbox: {
    ts: `import { Checkbox } from '@/components/ui/checkbox/checkbox';

export function CheckboxDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Checkbox defaultChecked />
      <span>Accept terms and conditions</span>
    </label>
  );
}`,
    js: `import { Checkbox } from '@/components/ui/checkbox/checkbox';

export function CheckboxDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <Checkbox defaultChecked />
      <span>Accept terms and conditions</span>
    </label>
  );
}`,
  },
  'radio-group': {
    ts: `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group/radio-group';

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable">
      <label><RadioGroupItem value="default" /> Default</label>
      <label><RadioGroupItem value="comfortable" /> Comfortable</label>
      <label><RadioGroupItem value="compact" /> Compact</label>
    </RadioGroup>
  );
}`,
    js: `import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group/radio-group';

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable">
      <label><RadioGroupItem value="default" /> Default</label>
      <label><RadioGroupItem value="comfortable" /> Comfortable</label>
      <label><RadioGroupItem value="compact" /> Compact</label>
    </RadioGroup>
  );
}`,
  },
  select: {
    ts: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select/select';

export function SelectDemo() {
  return (
    <Select defaultValue="react">
      <SelectTrigger>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="react">React / Next.js</SelectItem>
        <SelectItem value="vue">Vue / Nuxt</SelectItem>
        <SelectItem value="svelte">Svelte / SvelteKit</SelectItem>
        <SelectItem value="angular">Angular</SelectItem>
        <SelectItem value="solid">SolidJS</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
    js: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select/select';

export function SelectDemo() {
  return (
    <Select defaultValue="react">
      <SelectTrigger>
        <SelectValue placeholder="Choose a framework" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="react">React / Next.js</SelectItem>
        <SelectItem value="vue">Vue / Nuxt</SelectItem>
        <SelectItem value="svelte">Svelte / SvelteKit</SelectItem>
        <SelectItem value="angular">Angular</SelectItem>
        <SelectItem value="solid">SolidJS</SelectItem>
      </SelectContent>
    </Select>
  );
}`,
  },
  switch: {
    ts: `import { Switch } from '@/components/ui/switch/switch';

export function SwitchDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
      <Switch defaultChecked />
      <span>Enable dark-mode sync</span>
    </label>
  );
}`,
    js: `import { Switch } from '@/components/ui/switch/switch';

export function SwitchDemo() {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
      <Switch defaultChecked />
      <span>Enable dark-mode sync</span>
    </label>
  );
}`,
  },
  badge: {
    ts: `import { Badge } from '@/components/ui/badge/badge';

export function BadgeDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  );
}`,
    js: `import { Badge } from '@/components/ui/badge/badge';

export function BadgeDemo() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  );
}`,
  },
  card: {
    ts: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card/card';
import { Button } from '@/components/ui/button/button';

export function CardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Design tokens</CardTitle>
        <CardDescription>Zero Tailwind CSS required.</CardDescription>
      </CardHeader>
      <CardContent>Override --ui-* CSS custom properties at runtime.</CardContent>
      <CardFooter>
        <Button size="sm">Inspect tokens</Button>
      </CardFooter>
    </Card>
  );
}`,
    js: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card/card';
import { Button } from '@/components/ui/button/button';

export function CardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Design tokens</CardTitle>
        <CardDescription>Zero Tailwind CSS required.</CardDescription>
      </CardHeader>
      <CardContent>Override --ui-* CSS custom properties at runtime.</CardContent>
      <CardFooter>
        <Button size="sm">Inspect tokens</Button>
      </CardFooter>
    </Card>
  );
}`,
  },
  dialog: {
    ts: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog/dialog';
import { Button } from '@/components/ui/button/button';

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Changes save immediately to your workspace.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
    js: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog/dialog';
import { Button } from '@/components/ui/button/button';

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Changes save immediately to your workspace.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
  },
  'dropdown-menu': {
    ts: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu/dropdown-menu';
import { Button } from '@/components/ui/button/button';

export function DropdownDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Workspace</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem>Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
    js: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu/dropdown-menu';
import { Button } from '@/components/ui/button/button';

export function DropdownDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Workspace</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuItem>Settings <DropdownMenuShortcut>⌘,</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
  },
  tooltip: {
    ts: `import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip/tooltip';
import { Button } from '@/components/ui/button/button';

export function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Zero Tailwind required</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
    js: `import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip/tooltip';
import { Button } from '@/components/ui/button/button';

export function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Zero Tailwind required</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}`,
  },
  tabs: {
    ts: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs/tabs';

export function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage profile preferences.</TabsContent>
      <TabsContent value="security">Manage keys and sessions.</TabsContent>
    </Tabs>
  );
}`,
    js: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs/tabs';

export function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage profile preferences.</TabsContent>
      <TabsContent value="security">Manage keys and sessions.</TabsContent>
    </Tabs>
  );
}`,
  },
  accordion: {
    ts: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion/accordion';

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Does it require Tailwind?</AccordionTrigger>
        <AccordionContent>No. Default styles compile from SCSS + BEM to plain CSS.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Does it support JavaScript?</AccordionTrigger>
        <AccordionContent>Yes. Clean JSX variants are AST-generated alongside TSX.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
    js: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion/accordion';

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Does it require Tailwind?</AccordionTrigger>
        <AccordionContent>No. Default styles compile from SCSS + BEM to plain CSS.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Does it support JavaScript?</AccordionTrigger>
        <AccordionContent>Yes. Clean JSX variants are AST-generated alongside TSX.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
  },
};

export function loadAllComponents(): ComponentEntry[] {
  return COMPONENT_SLUGS.map((slug) => loadComponent(slug));
}

export function loadComponent(slug: ComponentSlug): ComponentEntry {
  const dir = join(ROOT, 'registry', slug);
  const meta = JSON.parse(readFileSync(join(dir, 'metadata.json'), 'utf8')) as RegistryMetadata;
  const reactTs = meta.frameworks.react.ts!;
  const reactJs = meta.frameworks.react.js!;

  return {
    ...meta,
    tsSource: readFileSync(join(ROOT, reactTs), 'utf8').trim(),
    jsSource: readFileSync(join(ROOT, reactJs), 'utf8').trim(),
    scssSource: readFileSync(join(ROOT, meta.styles.scss), 'utf8').trim(),
    cssSource: readFileSync(join(ROOT, meta.styles.css), 'utf8').trim(),
    usageTs: USAGE_MAP[slug].ts,
    usageJs: USAGE_MAP[slug].js,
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
    `- **Dependencies:** ${comp.dependencies.length ? comp.dependencies.join(', ') : 'none'}`,
    `- **Source attribution:** [${comp.attribution.source}](${comp.attribution.source}) (${comp.attribution.license}, ${comp.attribution.copyright})`,
    '',
    '## Usage (TypeScript)',
    '',
    '```tsx',
    comp.usageTs,
    '```',
    '',
    '## Component Source (TypeScript)',
    '',
    '```tsx',
    comp.tsSource,
    '```',
    '',
    '## Component Source (JavaScript)',
    '',
    '```jsx',
    comp.jsSource,
    '```',
    '',
    '## Styles (SCSS / BEM)',
    '',
    '```scss',
    comp.scssSource,
    '```',
  ].join('\n');
}

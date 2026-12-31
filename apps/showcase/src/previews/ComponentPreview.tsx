import { Button } from '@registry/button/react/ts/button';
import { Input } from '@registry/input/react/ts/input';
import { Textarea } from '@registry/textarea/react/ts/textarea';
import { Checkbox } from '@registry/checkbox/react/ts/checkbox';
import { RadioGroup, RadioGroupItem } from '@registry/radio-group/react/ts/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@registry/select/react/ts/select';
import { Switch } from '@registry/switch/react/ts/switch';
import { Badge } from '@registry/badge/react/ts/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@registry/card/react/ts/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@registry/dialog/react/ts/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@registry/dropdown-menu/react/ts/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@registry/tooltip/react/ts/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@registry/tabs/react/ts/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@registry/accordion/react/ts/accordion';

export function ComponentPreview({ slug }: { slug: string }) {
  switch (slug) {
    case 'button':
      return (
        <div className="home-stack" style={{ alignItems: 'center' }}>
          <div className="home-row" style={{ justifyContent: 'center' }}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="home-row" style={{ justifyContent: 'center' }}>
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
      );
    case 'input':
      return (
        <div className="home-stack" style={{ width: '100%', maxWidth: '22rem' }}>
          <div className="home-field">
            <label className="home-label" htmlFor="preview-email">
              Email
            </label>
            <Input id="preview-email" type="email" placeholder="you@example.com" />
          </div>
          <div className="home-field">
            <label className="home-label" htmlFor="preview-invalid">
              Invalid state
            </label>
            <Input id="preview-invalid" defaultValue="bad-input" aria-invalid="true" />
          </div>
          <Input disabled placeholder="Disabled input" />
        </div>
      );
    case 'textarea':
      return (
        <div className="home-field" style={{ width: '100%', maxWidth: '24rem' }}>
          <label className="home-label" htmlFor="preview-message">
            Your message
          </label>
          <Textarea id="preview-message" placeholder="Type your message here." rows={3} />
        </div>
      );
    case 'checkbox':
      return (
        <div className="home-stack">
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <Checkbox defaultChecked />
            <span>Accept terms and conditions</span>
          </label>
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <Checkbox />
            <span>Subscribe to changelog updates</span>
          </label>
          <label className="home-row" style={{ opacity: 0.6, fontSize: '0.875rem' }}>
            <Checkbox disabled />
            <span>Disabled checkbox</span>
          </label>
        </div>
      );
    case 'radio-group':
      return (
        <RadioGroup defaultValue="comfortable">
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <RadioGroupItem value="default" />
            <span>Default</span>
          </label>
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <RadioGroupItem value="comfortable" />
            <span>Comfortable</span>
          </label>
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <RadioGroupItem value="compact" />
            <span>Compact</span>
          </label>
        </RadioGroup>
      );
    case 'select':
      return (
        <Select defaultValue="react">
          <SelectTrigger style={{ minWidth: '14rem' }}>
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
    case 'switch':
      return (
        <div className="home-stack">
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <Switch defaultChecked />
            <span>Default switch</span>
          </label>
          <label className="home-row" style={{ cursor: 'pointer', fontSize: '0.875rem' }}>
            <Switch size="sm" defaultChecked />
            <span>Small switch</span>
          </label>
        </div>
      );
    case 'badge':
      return (
        <div className="home-row" style={{ justifyContent: 'center' }}>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="ghost">Ghost</Badge>
          <Badge variant="link">Link</Badge>
        </div>
      );
    case 'card':
      return (
        <Card style={{ width: '100%', maxWidth: '22rem' }}>
          <CardHeader>
            <CardTitle>Design tokens</CardTitle>
            <CardDescription>Zero Tailwind CSS required.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="home-caption">
              Override <code>--ui-*</code> CSS custom properties at runtime to retheme every
              component.
            </p>
          </CardContent>
          <CardFooter style={{ justifyContent: 'flex-end' }}>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Save</Button>
          </CardFooter>
        </Card>
      );
    case 'dialog':
      return (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your workspace profile here. Press Escape or click outside to close.
              </DialogDescription>
            </DialogHeader>
            <div className="home-field">
              <label className="home-label" htmlFor="dlg-name">
                Display name
              </label>
              <Input id="dlg-name" defaultValue="FormaUI" />
            </div>
            <DialogFooter showCloseButton>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      );
    case 'dropdown-menu':
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Workspace</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              Settings
              <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Delete workspace</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    case 'tooltip':
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover or focus me</Button>
            </TooltipTrigger>
            <TooltipContent>Zero Tailwind required</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    case 'tabs':
      return (
        <Tabs defaultValue="account" style={{ width: '100%', maxWidth: '24rem' }}>
          <TabsList style={{ width: '100%' }}>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Card>
              <CardContent style={{ paddingTop: '1.25rem' }}>
                <p className="home-caption">Manage display name, email, and avatar settings.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="security">
            <Card>
              <CardContent style={{ paddingTop: '1.25rem' }}>
                <p className="home-caption">Configure passwords and active sessions.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tokens">
            <Card>
              <CardContent style={{ paddingTop: '1.25rem' }}>
                <p className="home-caption">Tune --ui-radius and --ui-color-* values.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      );
    case 'accordion':
      return (
        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          style={{ width: '100%', maxWidth: '26rem' }}
        >
          <AccordionItem value="item-1">
            <AccordionTrigger>Does it require Tailwind CSS?</AccordionTrigger>
            <AccordionContent>
              No. FormaUI compiles SCSS + BEM (.ui-*) to standalone CSS backed by --ui-* tokens.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Does it support JavaScript?</AccordionTrigger>
            <AccordionContent>
              Yes. Valid JSX files are AST-generated from canonical TSX using the TypeScript
              compiler API and formatted with Prettier.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>How are primitives built?</AccordionTrigger>
            <AccordionContent>
              Interactive components adapt official shadcn/ui new-york-v4 (MIT) using unified
              radix-ui for accessibility, focus trapping, and keyboard navigation.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    default:
      return null;
  }
}

import { useState } from 'react';
import {
  BellIcon,
  MoreHorizontalIcon,
  SettingsIcon,
  SparklesIcon,
  TrashIcon,
  UserIcon,
} from 'lucide-react';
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
  CardAction,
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

export function HomeWorkbench() {
  const [framework, setFramework] = useState('react');
  const [notifications, setNotifications] = useState(true);
  const [savedNote, setSavedNote] = useState('');

  return (
    <TooltipProvider>
      <div className="home-grid">
        {/* Column 1: Profile Form Card */}
        <div className="home-stack">
          <Card>
            <CardHeader>
              <CardTitle>Create project</CardTitle>
              <CardDescription>
                Configure your design tokens and component source format.
              </CardDescription>
              <CardAction>
                <Badge variant="secondary">v0.1</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="home-stack">
              <div className="home-field">
                <label className="home-label" htmlFor="wb-name">
                  Project name
                </label>
                <Input id="wb-name" placeholder="acme-design-system" />
              </div>
              <div className="home-field">
                <label className="home-label" htmlFor="wb-fw">
                  Framework
                </label>
                <Select value={framework} onValueChange={setFramework}>
                  <SelectTrigger id="wb-fw" style={{ width: '100%' }}>
                    <SelectValue placeholder="Select framework" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="react">React / Next.js</SelectItem>
                    <SelectItem value="vue">Vue / Nuxt (planned)</SelectItem>
                    <SelectItem value="svelte">Svelte / SvelteKit (planned)</SelectItem>
                    <SelectItem value="angular">Angular (planned)</SelectItem>
                    <SelectItem value="solid">SolidJS (planned)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="home-field">
                <label className="home-label" htmlFor="wb-note">
                  Notes
                </label>
                <Textarea
                  id="wb-note"
                  placeholder="Optional CSS custom property overrides..."
                  value={savedNote}
                  onChange={(e) => setSavedNote(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter className="home-row-between" style={{ width: '100%' }}>
              <Button variant="outline">Cancel</Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Continue</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Project ready</DialogTitle>
                    <DialogDescription>
                      Selected framework: <strong>{framework}</strong>. Canonical SCSS + BEM styles
                      compile to standalone CSS with zero Tailwind dependency.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter showCloseButton>
                    <Button>Done</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Variants &amp; Badges</CardTitle>
              <CardDescription>Adapted from shadcn/ui new-york-v4 (MIT).</CardDescription>
            </CardHeader>
            <CardContent className="home-stack">
              <div className="home-row">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="outline">
                  Outline
                </Button>
                <Button size="sm" variant="ghost">
                  Ghost
                </Button>
                <Button size="sm" variant="destructive">
                  Delete
                </Button>
              </div>
              <div className="home-row">
                <Badge>Default</Badge>
                <Badge variant="secondary">SCSS + BEM</Badge>
                <Badge variant="outline">JS + TS</Badge>
                <Badge variant="destructive">Breaking</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Preferences + Menu + Tabs */}
        <div className="home-stack">
          <Card>
            <CardHeader>
              <CardTitle>Workspace preferences</CardTitle>
              <CardDescription>Native Radix state, focus, and keyboard navigation.</CardDescription>
              <CardAction>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label="Workspace actions">
                      <MoreHorizontalIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <UserIcon />
                      Profile
                      <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <SettingsIcon />
                      Settings
                      <DropdownMenuShortcut>⌘,</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <TrashIcon />
                      Reset theme
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardAction>
            </CardHeader>
            <CardContent className="home-stack">
              <div className="home-row-between">
                <div>
                  <div className="home-label">Release alerts</div>
                  <p className="home-caption">Notify on new component adaptations.</p>
                </div>
                <Switch
                  checked={notifications}
                  onCheckedChange={setNotifications}
                  aria-label="Toggle release alerts"
                />
              </div>

              <div className="home-field">
                <span className="home-label">Language variant</span>
                <RadioGroup defaultValue="ts">
                  <label className="home-row" style={{ fontSize: '0.875rem', cursor: 'pointer' }}>
                    <RadioGroupItem value="ts" />
                    <span>TypeScript (.tsx)</span>
                  </label>
                  <label className="home-row" style={{ fontSize: '0.875rem', cursor: 'pointer' }}>
                    <RadioGroupItem value="js" />
                    <span>JavaScript (.jsx, AST-generated)</span>
                  </label>
                </RadioGroup>
              </div>

              <label className="home-row" style={{ fontSize: '0.875rem', cursor: 'pointer' }}>
                <Checkbox defaultChecked />
                <span>Compile SCSS to standalone CSS</span>
              </label>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribution channels</CardTitle>
              <CardDescription>One registry, two installation paths.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="cli">
                <TabsList style={{ width: '100%' }}>
                  <TabsTrigger value="cli">CLI (Planned)</TabsTrigger>
                  <TabsTrigger value="npm">npm (Planned)</TabsTrigger>
                </TabsList>
                <TabsContent value="cli">
                  <p className="home-caption" style={{ paddingTop: '0.75rem' }}>
                    <code>npx formaui add button</code> copies editable source with your choice of
                    TS or JS and compiled BEM styles.
                  </p>
                </TabsContent>
                <TabsContent value="npm">
                  <p className="home-caption" style={{ paddingTop: '0.75rem' }}>
                    <code>npm install @formaui/react @formaui/styles</code> ships tree-shakeable ESM
                    modules with TypeScript declarations.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Accordion + Tooltip + Token overview */}
        <div className="home-stack">
          <Card>
            <CardHeader>
              <CardTitle>Architecture FAQ</CardTitle>
              <CardDescription>Keyboard-accessible Radix accordion.</CardDescription>
              <CardAction>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon-sm" aria-label="Show hint">
                      <SparklesIcon />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Zero Tailwind CSS required</TooltipContent>
                </Tooltip>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Is Tailwind CSS required?</AccordionTrigger>
                  <AccordionContent>
                    No. Components author in SCSS with BEM classes (<code>.ui-*</code>) and compile
                    to standalone CSS using <code>--ui-*</code> tokens.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>How are JS files kept valid?</AccordionTrigger>
                  <AccordionContent>
                    TypeScript Compiler API strips types with JSX preserved, then Prettier formats
                    each <code>.jsx</code> output — never blind file renaming.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>What about Vue, Svelte, Angular &amp; Solid?</AccordionTrigger>
                  <AccordionContent>
                    Native framework adapters are planned in Phase 3 over the same design tokens and
                    registry contracts.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Status: {notifications ? 'Enabled' : 'Muted'}</CardDescription>
              <CardAction>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="icon-sm" aria-label="Notification status">
                      <BellIcon />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Controlled via Switch above</TooltipContent>
                </Tooltip>
              </CardAction>
            </CardHeader>
            <CardFooter>
              <Button
                variant="outline"
                size="sm"
                style={{ width: '100%' }}
                onClick={() => setNotifications((prev) => !prev)}
              >
                {notifications ? 'Mute alerts' : 'Enable alerts'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  );
}

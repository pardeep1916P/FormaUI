'use client';
/**
 * Adapted from shadcn/ui new-york-v4 (tabs.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-tabs) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { cn } from '@formaui/core';
export function Tabs({ className, orientation = 'horizontal', ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn('ui-tabs', `ui-tabs--${orientation}`, className)}
      {...props}
    />
  );
}
export function TabsList({ className, variant = 'default', ...props }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn('ui-tabs__list', `ui-tabs__list--${variant}`, className)}
      {...props}
    />
  );
}
export function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn('ui-tabs__trigger', className)}
      {...props}
    />
  );
}
export function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('ui-tabs__content', className)}
      {...props}
    />
  );
}

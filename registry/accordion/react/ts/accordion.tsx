'use client';

/**
 * Adapted from shadcn/ui new-york-v4 (accordion.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-accordion) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { cn } from '@formaui/core';

export function Accordion(props: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('ui-accordion__item', className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="ui-accordion__header">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn('ui-accordion__trigger', className)}
        {...props}
      >
        {children}
        <ChevronDownIcon className="ui-accordion__chevron" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="ui-accordion__content"
      {...props}
    >
      <div className={cn('ui-accordion__content-inner', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

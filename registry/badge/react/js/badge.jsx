/**
 * Adapted from shadcn/ui new-york-v4 (badge.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-badge) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { Slot } from 'radix-ui';
import { cn } from '@formaui/core';
export function getBadgeClasses(variant = 'default', className) {
  return cn('ui-badge', `ui-badge--${variant}`, className);
}
export function Badge({ className, variant = 'default', asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : 'span';
  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={getBadgeClasses(variant, className)}
      {...props}
    />
  );
}

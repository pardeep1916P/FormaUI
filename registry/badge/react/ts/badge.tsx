/**
 * Adapted from shadcn/ui new-york-v4 (badge.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-badge) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { Slot } from 'radix-ui';
import { cn } from '@formaui/core';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

export interface BadgeProps extends React.ComponentProps<'span'> {
  variant?: BadgeVariant;
  asChild?: boolean;
}

export function getBadgeClasses(variant: BadgeVariant = 'default', className?: string): string {
  return cn('ui-badge', `ui-badge--${variant}`, className);
}

export function Badge({
  className,
  variant = 'default',
  asChild = false,
  ...props
}: BadgeProps) {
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

/**
 * Adapted from shadcn/ui new-york-v4 (button.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-button) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { Slot } from 'radix-ui';
import { cn } from '@formaui/core';

export type ButtonVariant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link';

export type ButtonSize =
  | 'default'
  | 'xs'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg';

export interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export function getButtonClasses(
  variant: ButtonVariant = 'default',
  size: ButtonSize = 'default',
  className?: string,
): string {
  return cn(
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--size-${size}`,
    className,
  );
}

export function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      type={asChild ? undefined : type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    />
  );
}

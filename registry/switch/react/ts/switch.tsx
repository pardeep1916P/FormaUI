'use client';

/**
 * Adapted from shadcn/ui new-york-v4 (switch.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-switch) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { Switch as SwitchPrimitive } from 'radix-ui';
import { cn } from '@formaui/core';

export interface SwitchProps extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  size?: 'sm' | 'default';
}

export function Switch({ className, size = 'default', ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn('ui-switch', `ui-switch--size-${size}`, className)}
      {...props}
    >
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className="ui-switch__thumb" />
    </SwitchPrimitive.Root>
  );
}

/**
 * Adapted from shadcn/ui new-york-v4 (input.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-input) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { cn } from '@formaui/core';
export function Input({ className, type = 'text', ...props }) {
  return <input type={type} data-slot="input" className={cn('ui-input', className)} {...props} />;
}

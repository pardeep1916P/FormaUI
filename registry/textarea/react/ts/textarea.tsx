/**
 * Adapted from shadcn/ui new-york-v4 (textarea.tsx) — MIT License, Copyright (c) 2023 shadcn.
 * Styled with FormaUI SCSS + BEM (.ui-textarea) and --ui-* CSS Custom Properties (zero Tailwind).
 */
import * as React from 'react';
import { cn } from '@formaui/core';

export type TextareaProps = React.ComponentProps<'textarea'>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn('ui-textarea', className)}
      {...props}
    />
  );
}

import { splitProps, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export type TextareaProps = JSX.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea(rawProps: TextareaProps) {
  const [local, rest] = splitProps(rawProps, ['class']);

  return <textarea data-slot="textarea" class={cn('ui-textarea', local.class)} {...rest} />;
}

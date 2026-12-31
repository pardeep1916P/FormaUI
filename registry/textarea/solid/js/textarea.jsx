import { splitProps } from 'solid-js';
import { cn } from '@formaui/core';

export function Textarea(rawProps) {
  const [local, rest] = splitProps(rawProps, ['class']);

  return <textarea data-slot="textarea" class={cn('ui-textarea', local.class)} {...rest} />;
}

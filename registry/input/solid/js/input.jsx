import { mergeProps, splitProps } from 'solid-js';
import { cn } from '@formaui/core';

export function Input(rawProps) {
  const merged = mergeProps({ type: 'text' }, rawProps);
  const [local, rest] = splitProps(merged, ['class']);

  return <input data-slot="input" class={cn('ui-input', local.class)} {...rest} />;
}

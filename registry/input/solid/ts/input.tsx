import { mergeProps, splitProps, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export type InputProps = JSX.InputHTMLAttributes<HTMLInputElement>;

export function Input(rawProps: InputProps) {
  const merged = mergeProps({ type: 'text' }, rawProps);
  const [local, rest] = splitProps(merged, ['class']);

  return <input data-slot="input" class={cn('ui-input', local.class)} {...rest} />;
}

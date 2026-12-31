import { mergeProps, splitProps } from 'solid-js';
import { cn } from '@formaui/core';

export function Badge(rawProps) {
  const merged = mergeProps({ variant: 'default' }, rawProps);
  const [local, rest] = splitProps(merged, ['variant', 'class', 'children']);

  return (
    <span
      data-slot="badge"
      data-variant={local.variant}
      class={cn('ui-badge', `ui-badge--${local.variant}`, local.class)}
      {...rest}
    >
      {local.children}
    </span>
  );
}

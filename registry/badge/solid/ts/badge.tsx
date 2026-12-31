import { mergeProps, splitProps, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

export interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge(rawProps: BadgeProps) {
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

import { mergeProps, splitProps, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize =
  | 'default'
  | 'xs'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg';

export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button(rawProps: ButtonProps) {
  const merged = mergeProps({ variant: 'default', size: 'default', type: 'button' }, rawProps);
  const [local, rest] = splitProps(merged, ['variant', 'size', 'class', 'children']);

  return (
    <button
      data-slot="button"
      data-variant={local.variant}
      data-size={local.size}
      class={cn(
        'ui-button',
        `ui-button--${local.variant}`,
        `ui-button--size-${local.size}`,
        local.class,
      )}
      {...rest}
    >
      {local.children}
    </button>
  );
}

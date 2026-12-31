import { mergeProps, splitProps } from 'solid-js';
import { cn } from '@formaui/core';

export function Button(rawProps) {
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

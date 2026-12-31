<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cn } from '@formaui/core';

  type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  type ButtonSize =
    | 'default'
    | 'xs'
    | 'sm'
    | 'lg'
    | 'icon'
    | 'icon-xs'
    | 'icon-sm'
    | 'icon-lg';

  interface Props extends HTMLButtonAttributes {
    variant?: ButtonVariant;
    size?: ButtonSize;
    class?: string;
    children?: Snippet;
  }

  let {
    variant = 'default',
    size = 'default',
    type = 'button',
    class: className,
    children,
    ...rest
  }: Props = $props();

  let classes = $derived(
    cn('ui-button', `ui-button--${variant}`, `ui-button--size-${size}`, className),
  );
</script>

<button
  data-slot="button"
  data-variant={variant}
  data-size={size}
  {type}
  class={classes}
  {...rest}
>
  {@render children?.()}
</button>

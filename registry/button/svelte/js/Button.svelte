<script>
  import { cn } from '@formaui/core';

  let {
    variant = 'default',
    size = 'default',
    type = 'button',
    class: className = undefined,
    children,
    ...rest
  } = $props();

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

<script>
  import { cn } from '@formaui/core';

  let { variant = 'default', class: className = undefined, children } = $props();
</script>

<span
  data-slot="badge"
  data-variant={variant}
  class={cn('ui-badge', `ui-badge--${variant}`, className)}
>
  {@render children?.()}
</span>

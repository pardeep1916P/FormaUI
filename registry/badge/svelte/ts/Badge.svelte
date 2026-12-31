<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@formaui/core';

  type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

  interface Props {
    variant?: BadgeVariant;
    class?: string;
    children?: Snippet;
  }

  let { variant = 'default', class: className, children }: Props = $props();
</script>

<span
  data-slot="badge"
  data-variant={variant}
  class={cn('ui-badge', `ui-badge--${variant}`, className)}
>
  {@render children?.()}
</span>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@formaui/core';

  interface Props {
    text: string;
    class?: string;
    children?: Snippet;
  }

  let { text, class: className, children }: Props = $props();
  let visible = $state(false);
  const id = $props.id();
</script>

<span
  style="position: relative; display: inline-flex"
  onmouseenter={() => (visible = true)}
  onmouseleave={() => (visible = false)}
  onfocusin={() => (visible = true)}
  onfocusout={() => (visible = false)}
>
  <span aria-describedby={visible ? id : undefined}>{@render children?.()}</span>
  {#if visible}
    <span
      {id}
      role="tooltip"
      data-slot="tooltip-content"
      data-state="instant-open"
      class={cn('ui-tooltip__content', className)}
      style="position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%); white-space: nowrap"
    >
      {text}
    </span>
  {/if}
</span>

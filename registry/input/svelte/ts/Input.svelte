<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cn } from '@formaui/core';

  interface Props extends HTMLInputAttributes {
    value?: string | number;
    class?: string;
  }

  let {
    value = $bindable(''),
    type = 'text',
    class: className,
    ...rest
  }: Props = $props();

  let classes = $derived(cn('ui-input', className));
</script>

<input data-slot="input" {type} bind:value class={classes} {...rest} />

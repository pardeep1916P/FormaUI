<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import { cn } from '@formaui/core';

  interface Props extends HTMLTextareaAttributes {
    value?: string;
    class?: string;
  }

  let { value = $bindable(''), class: className, ...rest }: Props = $props();
  let classes = $derived(cn('ui-textarea', className));
</script>

<textarea data-slot="textarea" bind:value class={classes} {...rest}></textarea>

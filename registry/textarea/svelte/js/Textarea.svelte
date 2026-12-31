<script>
  import { cn } from '@formaui/core';

  let { value = $bindable(''), class: className = undefined, ...rest } = $props();
  let classes = $derived(cn('ui-textarea', className));
</script>

<textarea data-slot="textarea" bind:value class={classes} {...rest}></textarea>

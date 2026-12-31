<script>
  import { cn } from '@formaui/core';

  let {
    value = $bindable(''),
    type = 'text',
    class: className = undefined,
    ...rest
  } = $props();

  let classes = $derived(cn('ui-input', className));
</script>

<input data-slot="input" {type} bind:value class={classes} {...rest} />

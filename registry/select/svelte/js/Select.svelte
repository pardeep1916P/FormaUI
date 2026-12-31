<script>
  import { cn } from '@formaui/core';

  let {
    value = $bindable(''),
    options = [],
    placeholder = 'Select an option',
    disabled = false,
    size = 'default',
    class: className = undefined,
  } = $props();
</script>

<select
  data-slot="select-trigger"
  data-size={size}
  bind:value
  {disabled}
  class={cn('ui-select__trigger', `ui-select__trigger--size-${size}`, className)}
>
  {#if placeholder}
    <option value="" disabled>{placeholder}</option>
  {/if}
  {#each options as opt (opt.value)}
    <option value={opt.value} disabled={opt.disabled}>{opt.label}</option>
  {/each}
</select>

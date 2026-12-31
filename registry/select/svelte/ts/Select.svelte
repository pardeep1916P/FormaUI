<script lang="ts">
  import { cn } from '@formaui/core';

  interface Option {
    label: string;
    value: string;
    disabled?: boolean;
  }

  interface Props {
    value?: string;
    options: Option[];
    placeholder?: string;
    disabled?: boolean;
    size?: 'sm' | 'default';
    class?: string;
  }

  let {
    value = $bindable(''),
    options,
    placeholder = 'Select an option',
    disabled = false,
    size = 'default',
    class: className,
  }: Props = $props();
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

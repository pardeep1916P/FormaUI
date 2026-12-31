<script lang="ts">
  import { cn } from '@formaui/core';

  interface Props {
    checked?: boolean;
    disabled?: boolean;
    class?: string;
    onchange?: (checked: boolean) => void;
  }

  let {
    checked = $bindable(false),
    disabled = false,
    class: className,
    onchange,
  }: Props = $props();

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="checkbox"
  data-slot="checkbox"
  aria-checked={checked}
  data-state={checked ? 'checked' : 'unchecked'}
  {disabled}
  class={cn('ui-checkbox', className)}
  onclick={toggle}
>
  {#if checked}
    <span data-slot="checkbox-indicator" class="ui-checkbox__indicator">
      <svg
        class="ui-checkbox__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  {/if}
</button>

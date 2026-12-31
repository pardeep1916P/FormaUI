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
    class?: string;
    onchange?: (value: string) => void;
  }

  let { value = $bindable(''), options, class: className, onchange }: Props = $props();

  function select(next: string, disabled?: boolean) {
    if (disabled) return;
    value = next;
    onchange?.(next);
  }
</script>

<div role="radiogroup" data-slot="radio-group" class={cn('ui-radio-group', className)}>
  {#each options as opt (opt.value)}
    <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem; cursor: pointer;">
      <button
        type="button"
        role="radio"
        data-slot="radio-group-item"
        aria-checked={value === opt.value}
        data-state={value === opt.value ? 'checked' : 'unchecked'}
        disabled={opt.disabled}
        class="ui-radio-group__item"
        onclick={() => select(opt.value, opt.disabled)}
      >
        {#if value === opt.value}
          <span data-slot="radio-group-indicator" class="ui-radio-group__indicator">
            <svg class="ui-radio-group__dot" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
            </svg>
          </span>
        {/if}
      </button>
      <span>{opt.label}</span>
    </label>
  {/each}
</div>

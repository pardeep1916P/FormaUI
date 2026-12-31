<script>
  import { cn } from '@formaui/core';

  let { items = [], defaultValue = undefined, class: className = undefined } = $props();
  let openItem = $state(defaultValue ?? null);
</script>

<div data-slot="accordion" class={cn('ui-accordion', className)}>
  {#each items as item (item.value)}
    <div data-slot="accordion-item" class="ui-accordion__item">
      <h3 class="ui-accordion__header">
        <button
          type="button"
          data-slot="accordion-trigger"
          aria-expanded={openItem === item.value}
          data-state={openItem === item.value ? 'open' : 'closed'}
          class="ui-accordion__trigger"
          onclick={() => (openItem = openItem === item.value ? null : item.value)}
        >
          <span>{item.trigger}</span>
          <svg
            class="ui-accordion__chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      {#if openItem === item.value}
        <div data-slot="accordion-content" data-state="open" class="ui-accordion__content">
          <div class="ui-accordion__content-inner">{item.content}</div>
        </div>
      {/if}
    </div>
  {/each}
</div>

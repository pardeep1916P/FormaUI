<script>
  import { cn } from '@formaui/core';

  let {
    title = undefined,
    description = undefined,
    class: className = undefined,
    children = undefined,
    footer = undefined,
  } = $props();
</script>

<div data-slot="card" class={cn('ui-card', className)}>
  {#if title || description}
    <div class="ui-card__header">
      {#if title}
        <div data-slot="card-title" class="ui-card__title">{title}</div>
      {/if}
      {#if description}
        <div data-slot="card-description" class="ui-card__description">{description}</div>
      {/if}
    </div>
  {/if}
  {#if children}
    <div data-slot="card-content" class="ui-card__content">{@render children()}</div>
  {/if}
  {#if footer}
    <div data-slot="card-footer" class="ui-card__footer">{@render footer()}</div>
  {/if}
</div>

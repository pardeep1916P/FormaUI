<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@formaui/core';

  interface MenuItem {
    label: string;
    shortcut?: string;
    destructive?: boolean;
    disabled?: boolean;
    action?: () => void;
  }

  interface Props {
    label?: string;
    items: MenuItem[];
    class?: string;
    trigger?: Snippet<[{ toggle: () => void; open: boolean }]>;
  }

  let { label, items, class: className, trigger }: Props = $props();
  let open = $state(false);
  let rootEl: HTMLDivElement | undefined = $state();

  $effect(() => {
    function onDocClick(event: MouseEvent) {
      if (rootEl && !rootEl.contains(event.target as Node)) open = false;
    }
    function onKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') open = false;
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeydown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeydown);
    };
  });

  function select(item: MenuItem) {
    if (item.disabled) return;
    item.action?.();
    open = false;
  }
</script>

<div bind:this={rootEl} style="position: relative; display: inline-block">
  {@render trigger?.({ toggle: () => (open = !open), open })}
  {#if open}
    <div
      role="menu"
      data-slot="dropdown-menu-content"
      data-state="open"
      class={cn('ui-dropdown-menu__content', className)}
      style="position: absolute; top: calc(100% + 6px); left: 0"
    >
      {#if label}
        <div data-slot="dropdown-menu-label" class="ui-dropdown-menu__label">{label}</div>
        <div class="ui-dropdown-menu__separator"></div>
      {/if}
      {#each items as item (item.label)}
        <button
          type="button"
          role="menuitem"
          disabled={item.disabled}
          class={cn(
            'ui-dropdown-menu__item',
            item.destructive && 'ui-dropdown-menu__item--destructive',
          )}
          style="width: 100%; border: 0; background: transparent; text-align: left"
          onclick={() => select(item)}
        >
          <span>{item.label}</span>
          {#if item.shortcut}
            <span class="ui-dropdown-menu__shortcut">{item.shortcut}</span>
          {/if}
        </button>
      {/each}
    </div>
  {/if}
</div>

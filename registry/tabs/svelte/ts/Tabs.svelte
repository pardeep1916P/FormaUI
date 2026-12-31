<script lang="ts">
  import { cn } from '@formaui/core';

  interface TabItem {
    value: string;
    label: string;
    content: string;
  }

  interface Props {
    tabs: TabItem[];
    value?: string;
    variant?: 'default' | 'line';
    class?: string;
  }

  let { tabs, value = $bindable(), variant = 'default', class: className }: Props = $props();
  let active = $derived(value ?? tabs[0]?.value ?? '');
</script>

<div data-slot="tabs" class={cn('ui-tabs', 'ui-tabs--horizontal', className)}>
  <div role="tablist" data-slot="tabs-list" class={cn('ui-tabs__list', `ui-tabs__list--${variant}`)}>
    {#each tabs as tab (tab.value)}
      <button
        type="button"
        role="tab"
        data-slot="tabs-trigger"
        aria-selected={active === tab.value}
        data-state={active === tab.value ? 'active' : 'inactive'}
        class="ui-tabs__trigger"
        onclick={() => (value = tab.value)}
      >
        {tab.label}
      </button>
    {/each}
  </div>
  {#each tabs as tab (tab.value)}
    {#if active === tab.value}
      <div role="tabpanel" data-slot="tabs-content" data-state="active" class="ui-tabs__content">
        <div class="ui-card" style="padding: 1rem">{tab.content}</div>
      </div>
    {/if}
  {/each}
</div>

import { For, Show, createSignal, mergeProps } from 'solid-js';
import { cn } from '@formaui/core';

export interface TabItem {
  value: string;
  label: string;
  content: string;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultValue?: string;
  variant?: 'default' | 'line';
  class?: string;
}

export function Tabs(rawProps: TabsProps) {
  const props = mergeProps({ variant: 'default' }, rawProps);
  const [active, setActive] = createSignal(props.defaultValue ?? props.tabs[0]?.value ?? '');

  return (
    <div data-slot="tabs" class={cn('ui-tabs', 'ui-tabs--horizontal', props.class)}>
      <div
        role="tablist"
        data-slot="tabs-list"
        class={cn('ui-tabs__list', `ui-tabs__list--${props.variant}`)}
      >
        <For each={props.tabs}>
          {(tab) => (
            <button
              type="button"
              role="tab"
              data-slot="tabs-trigger"
              aria-selected={active() === tab.value}
              data-state={active() === tab.value ? 'active' : 'inactive'}
              class="ui-tabs__trigger"
              onClick={() => setActive(tab.value)}
            >
              {tab.label}
            </button>
          )}
        </For>
      </div>
      <For each={props.tabs}>
        {(tab) => (
          <Show when={active() === tab.value}>
            <div
              role="tabpanel"
              data-slot="tabs-content"
              data-state="active"
              class="ui-tabs__content"
            >
              <div class="ui-card" style={{ padding: '1rem' }}>
                {tab.content}
              </div>
            </div>
          </Show>
        )}
      </For>
    </div>
  );
}

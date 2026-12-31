import { For, Show, createSignal } from 'solid-js';
import { cn } from '@formaui/core';

export interface AccordionItemDef {
  value: string;
  trigger: string;
  content: string;
}

export interface AccordionProps {
  items: AccordionItemDef[];
  defaultValue?: string;
  class?: string;
}

export function Accordion(props: AccordionProps) {
  const [openItem, setOpenItem] = createSignal<string | null>(props.defaultValue ?? null);

  function toggle(value: string) {
    setOpenItem(openItem() === value ? null : value);
  }

  return (
    <div data-slot="accordion" class={cn('ui-accordion', props.class)}>
      <For each={props.items}>
        {(item) => (
          <div data-slot="accordion-item" class="ui-accordion__item">
            <h3 class="ui-accordion__header">
              <button
                type="button"
                data-slot="accordion-trigger"
                aria-expanded={openItem() === item.value}
                data-state={openItem() === item.value ? 'open' : 'closed'}
                class="ui-accordion__trigger"
                onClick={() => toggle(item.value)}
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
            <Show when={openItem() === item.value}>
              <div data-slot="accordion-content" data-state="open" class="ui-accordion__content">
                <div class="ui-accordion__content-inner">{item.content}</div>
              </div>
            </Show>
          </div>
        )}
      </For>
    </div>
  );
}

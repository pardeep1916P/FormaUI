import { For, Show, createSignal, onCleanup, onMount, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export interface DropdownMenuItemDef {
  label: string;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  action?: () => void;
}

export interface DropdownMenuProps {
  label?: string;
  items: DropdownMenuItemDef[];
  class?: string;
  trigger: (api: { toggle: () => void; open: boolean }) => JSX.Element;
}

export function DropdownMenu(props: DropdownMenuProps) {
  const [open, setOpen] = createSignal(false);
  let rootEl: HTMLDivElement | undefined;

  onMount(() => {
    const doc = globalThis.document;
    const onDocClick = (event: MouseEvent) => {
      if (rootEl && !rootEl.contains(event.target as Node)) setOpen(false);
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    doc?.addEventListener('click', onDocClick);
    doc?.addEventListener('keydown', onKeydown);
    onCleanup(() => {
      doc?.removeEventListener('click', onDocClick);
      doc?.removeEventListener('keydown', onKeydown);
    });
  });

  return (
    <div
      ref={(el) => {
        rootEl = el;
      }}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {props.trigger({ toggle: () => setOpen((v) => !v), open: open() })}
      <Show when={open()}>
        <div
          role="menu"
          data-slot="dropdown-menu-content"
          data-state="open"
          class={cn('ui-dropdown-menu__content', props.class)}
          style={{ position: 'absolute', top: 'calc(100% + 6px)', left: '0' }}
        >
          <Show when={props.label}>
            <div data-slot="dropdown-menu-label" class="ui-dropdown-menu__label">
              {props.label}
            </div>
            <div class="ui-dropdown-menu__separator" />
          </Show>
          <For each={props.items}>
            {(item) => (
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                class={cn(
                  'ui-dropdown-menu__item',
                  item.destructive && 'ui-dropdown-menu__item--destructive',
                )}
                style={{
                  width: '100%',
                  border: '0',
                  background: 'transparent',
                  'text-align': 'left',
                }}
                onClick={() => {
                  if (item.disabled) return;
                  item.action?.();
                  setOpen(false);
                }}
              >
                <span>{item.label}</span>
                <Show when={item.shortcut}>
                  <span class="ui-dropdown-menu__shortcut">{item.shortcut}</span>
                </Show>
              </button>
            )}
          </For>
        </div>
      </Show>
    </div>
  );
}

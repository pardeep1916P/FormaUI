import { Show, createSignal } from 'solid-js';
import { cn } from '@formaui/core';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  class?: string;
  onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox(props: CheckboxProps) {
  const [internal, setInternal] = createSignal(Boolean(props.defaultChecked));
  const isChecked = () => props.checked ?? internal();

  function toggle() {
    if (props.disabled) return;
    const next = !isChecked();
    if (props.checked === undefined) setInternal(next);
    props.onCheckedChange?.(next);
  }

  return (
    <button
      type="button"
      role="checkbox"
      data-slot="checkbox"
      aria-checked={isChecked()}
      data-state={isChecked() ? 'checked' : 'unchecked'}
      disabled={props.disabled}
      class={cn('ui-checkbox', props.class)}
      onClick={toggle}
    >
      <Show when={isChecked()}>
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
      </Show>
    </button>
  );
}

import { For, Show, createSignal } from 'solid-js';
import { cn } from '@formaui/core';

export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  options: RadioOption[];
  class?: string;
  onValueChange?: (value: string) => void;
}

export function RadioGroup(props: RadioGroupProps) {
  const [internal, setInternal] = createSignal(props.defaultValue ?? '');
  const current = () => props.value ?? internal();

  function select(next: string, disabled?: boolean) {
    if (disabled) return;
    if (props.value === undefined) setInternal(next);
    props.onValueChange?.(next);
  }

  return (
    <div role="radiogroup" data-slot="radio-group" class={cn('ui-radio-group', props.class)}>
      <For each={props.options}>
        {(opt) => (
          <label
            style={{
              display: 'flex',
              'align-items': 'center',
              gap: '0.5rem',
              'font-size': '0.875rem',
              cursor: 'pointer',
            }}
          >
            <button
              type="button"
              role="radio"
              data-slot="radio-group-item"
              aria-checked={current() === opt.value}
              data-state={current() === opt.value ? 'checked' : 'unchecked'}
              disabled={opt.disabled}
              class="ui-radio-group__item"
              onClick={() => select(opt.value, opt.disabled)}
            >
              <Show when={current() === opt.value}>
                <span data-slot="radio-group-indicator" class="ui-radio-group__indicator">
                  <svg class="ui-radio-group__dot" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </span>
              </Show>
            </button>
            <span>{opt.label}</span>
          </label>
        )}
      </For>
    </div>
  );
}

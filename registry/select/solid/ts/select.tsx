import { For, Show, mergeProps } from 'solid-js';
import { cn } from '@formaui/core';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps {
  value?: string;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  size?: 'sm' | 'default';
  class?: string;
  onValueChange?: (value: string) => void;
}

export function Select(rawProps: SelectProps) {
  const props = mergeProps({ size: 'default', placeholder: 'Select an option' }, rawProps);

  return (
    <select
      data-slot="select-trigger"
      data-size={props.size}
      value={props.value ?? ''}
      disabled={props.disabled}
      class={cn('ui-select__trigger', `ui-select__trigger--size-${props.size}`, props.class)}
      onChange={(e) => props.onValueChange?.(e.currentTarget.value)}
    >
      <Show when={props.placeholder}>
        <option value="" disabled>
          {props.placeholder}
        </option>
      </Show>
      <For each={props.options}>
        {(opt) => (
          <option value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        )}
      </For>
    </select>
  );
}

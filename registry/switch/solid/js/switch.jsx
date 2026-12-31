import { createSignal, mergeProps } from 'solid-js';
import { cn } from '@formaui/core';

export function Switch(rawProps) {
  const props = mergeProps({ size: 'default' }, rawProps);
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
      role="switch"
      data-slot="switch"
      data-size={props.size}
      aria-checked={isChecked()}
      data-state={isChecked() ? 'checked' : 'unchecked'}
      disabled={props.disabled}
      class={cn('ui-switch', `ui-switch--size-${props.size}`, props.class)}
      onClick={toggle}
    >
      <span data-slot="switch-thumb" class="ui-switch__thumb" />
    </button>
  );
}

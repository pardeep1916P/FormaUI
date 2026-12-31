<script>
  import { cn } from '@formaui/core';

  let {
    checked = $bindable(false),
    size = 'default',
    disabled = false,
    class: className = undefined,
    onchange = undefined,
  } = $props();

  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  type="button"
  role="switch"
  data-slot="switch"
  data-size={size}
  aria-checked={checked}
  data-state={checked ? 'checked' : 'unchecked'}
  {disabled}
  class={cn('ui-switch', `ui-switch--size-${size}`, className)}
  onclick={toggle}
>
  <span data-slot="switch-thumb" class="ui-switch__thumb"></span>
</button>

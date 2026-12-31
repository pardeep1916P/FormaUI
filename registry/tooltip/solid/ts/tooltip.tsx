import { Show, createSignal, createUniqueId, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export interface TooltipProps {
  text: string;
  class?: string;
  children: JSX.Element;
}

export function Tooltip(props: TooltipProps) {
  const [visible, setVisible] = createSignal(false);
  const id = createUniqueId();

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocusIn={() => setVisible(true)}
      onFocusOut={() => setVisible(false)}
    >
      <span aria-describedby={visible() ? id : undefined}>{props.children}</span>
      <Show when={visible()}>
        <span
          id={id}
          role="tooltip"
          data-slot="tooltip-content"
          data-state="instant-open"
          class={cn('ui-tooltip__content', props.class)}
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 6px)',
            left: '50%',
            transform: 'translateX(-50%)',
            'white-space': 'nowrap',
          }}
        >
          {props.text}
        </span>
      </Show>
    </span>
  );
}

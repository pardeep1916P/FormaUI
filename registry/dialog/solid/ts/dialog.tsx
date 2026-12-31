import { Show, createEffect, createUniqueId, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  showCloseButton?: boolean;
  class?: string;
  children?: JSX.Element;
  footer?: JSX.Element;
}

export function Dialog(props: DialogProps) {
  let dialogEl: HTMLDialogElement | undefined;
  const id = createUniqueId();
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  createEffect(() => {
    if (!dialogEl) return;
    if (props.open && !dialogEl.open) dialogEl.showModal();
    else if (!props.open && dialogEl.open) dialogEl.close();
  });

  return (
    <dialog
      ref={(el) => {
        dialogEl = el;
      }}
      data-slot="dialog-content"
      aria-labelledby={props.title ? titleId : undefined}
      aria-describedby={props.description ? descId : undefined}
      class={cn('ui-dialog__content', props.class)}
      style={{ margin: '0' }}
      onCancel={(e) => {
        e.preventDefault();
        props.onOpenChange(false);
      }}
      onClick={(e) => {
        if (e.target === dialogEl) props.onOpenChange(false);
      }}
    >
      <div class="ui-dialog__header">
        <Show when={props.title}>
          <h2 id={titleId} data-slot="dialog-title" class="ui-dialog__title">
            {props.title}
          </h2>
        </Show>
        <Show when={props.description}>
          <p id={descId} data-slot="dialog-description" class="ui-dialog__description">
            {props.description}
          </p>
        </Show>
      </div>
      {props.children}
      <Show when={props.footer}>
        <div data-slot="dialog-footer" class="ui-dialog__footer">
          {props.footer}
        </div>
      </Show>
      <Show when={props.showCloseButton !== false}>
        <button
          type="button"
          data-slot="dialog-close"
          class="ui-dialog__close"
          aria-label="Close"
          onClick={() => props.onOpenChange(false)}
        >
          <svg
            class="ui-dialog__close-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </Show>
    </dialog>
  );
}

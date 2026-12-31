<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '@formaui/core';

  interface Props {
    open?: boolean;
    title?: string;
    description?: string;
    showCloseButton?: boolean;
    class?: string;
    children?: Snippet;
    footer?: Snippet;
  }

  let {
    open = $bindable(false),
    title,
    description,
    showCloseButton = true,
    class: className,
    children,
    footer,
  }: Props = $props();

  let dialogEl: HTMLDialogElement | undefined = $state();
  const titleId = $props.id() + '-title';
  const descId = $props.id() + '-desc';

  $effect(() => {
    if (!dialogEl) return;
    if (open && !dialogEl.open) dialogEl.showModal();
    else if (!open && dialogEl.open) dialogEl.close();
  });

  function onCancel(event: Event) {
    event.preventDefault();
    open = false;
  }

  function onBackdropClick(event: MouseEvent) {
    if (event.target === dialogEl) open = false;
  }
</script>

<dialog
  bind:this={dialogEl}
  data-slot="dialog-content"
  aria-labelledby={title ? titleId : undefined}
  aria-describedby={description ? descId : undefined}
  class={cn('ui-dialog__content', className)}
  style="margin: 0"
  oncancel={onCancel}
  onclick={onBackdropClick}
>
  <div class="ui-dialog__header">
    {#if title}
      <h2 id={titleId} data-slot="dialog-title" class="ui-dialog__title">{title}</h2>
    {/if}
    {#if description}
      <p id={descId} data-slot="dialog-description" class="ui-dialog__description">{description}</p>
    {/if}
  </div>
  {@render children?.()}
  {#if footer}
    <div data-slot="dialog-footer" class="ui-dialog__footer">{@render footer()}</div>
  {/if}
  {#if showCloseButton}
    <button
      type="button"
      data-slot="dialog-close"
      class="ui-dialog__close"
      aria-label="Close"
      onclick={() => (open = false)}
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
  {/if}
</dialog>

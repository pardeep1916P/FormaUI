<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { getDialogClasses } from '../common/classes';
import { DIALOG_DEFAULTS } from '../spec/contract';
import { useDialogContext } from './context';

export interface VueDialogContentProps {
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  closeLabel?: string;
}

const props = withDefaults(defineProps<VueDialogContentProps>(), {
  closeOnEscape: DIALOG_DEFAULTS.closeOnEscape,
  closeOnBackdrop: DIALOG_DEFAULTS.closeOnBackdrop,
  showCloseButton: DIALOG_DEFAULTS.showCloseButton,
  closeLabel: DIALOG_DEFAULTS.closeLabel,
});

const ctx = useDialogContext('DialogContent');
const dialogRef = ref<HTMLDialogElement | null>(null);
let previousFocus: HTMLElement | null = null;
let previousOverflow: string | null = null;
let pointerDownOnBackdrop = false;

function syncDialog(isOpen: boolean): void {
  const dialog = dialogRef.value;
  if (!dialog || typeof document === 'undefined') {
    return;
  }

  if (isOpen) {
    if (!dialog.open) {
      previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    }
  } else if (dialog.open) {
    dialog.close();
    if (previousOverflow !== null) {
      document.body.style.overflow = previousOverflow;
      previousOverflow = null;
    }
    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus();
      previousFocus = null;
    }
  }
}

watch(ctx.open, (isOpen) => {
  syncDialog(isOpen);
});

onMounted(() => {
  syncDialog(ctx.open.value);
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined' && previousOverflow !== null) {
    document.body.style.overflow = previousOverflow;
    previousOverflow = null;
  }
});

function handleCancel(event: Event): void {
  event.preventDefault();
  if (props.closeOnEscape) {
    ctx.setOpen(false);
  }
}

function handlePointerDown(event: PointerEvent): void {
  pointerDownOnBackdrop = event.target === dialogRef.value;
}

function handleClick(event: MouseEvent): void {
  const clickedBackdrop = pointerDownOnBackdrop && event.target === dialogRef.value;
  pointerDownOnBackdrop = false;
  if (props.closeOnBackdrop && clickedBackdrop) {
    ctx.setOpen(false);
  }
}
</script>

<template>
  <dialog
    :id="ctx.contentId"
    ref="dialogRef"
    aria-modal="true"
    :aria-labelledby="ctx.hasTitle.value ? ctx.titleId : undefined"
    :aria-describedby="ctx.hasDescription.value ? ctx.descriptionId : undefined"
    :class="getDialogClasses()"
    @cancel="handleCancel"
    @pointerdown="handlePointerDown"
    @click="handleClick"
  >
    <div class="fu-dialog__surface">
      <button
        v-if="props.showCloseButton"
        type="button"
        class="fu-dialog__close"
        :aria-label="props.closeLabel"
        @click="ctx.setOpen(false)"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class="fu-dialog__close-icon">
          <path
            d="M4 4l8 8M12 4l-8 8"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <slot />
    </div>
  </dialog>
</template>

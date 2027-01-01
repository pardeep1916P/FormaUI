<script setup>
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue';
const props = defineProps({
  open: { default: undefined },
  title: { default: undefined },
  description: { default: undefined },
  showCloseButton: { default: true },
  class: { default: undefined },
});
const emit = defineEmits(['update:open']);
const id = useId();
const titleId = `${id}-title`;
const descId = `${id}-desc`;
const dialogEl = ref(null);
const internalOpen = ref(false);
const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value));
function setOpen(next) {
  if (props.open === undefined) internalOpen.value = next;
  emit('update:open', next);
}
watch(isOpen, (open) => {
  const el = dialogEl.value;
  if (!el) return;
  if (open && !el.open && typeof el.showModal === 'function') {
    el.showModal();
  } else if (!open && el.open) {
    el.close();
  }
});
function onCancel(event) {
  event.preventDefault();
  setOpen(false);
}
function onBackdropClick(event) {
  if (event.target === dialogEl.value) {
    setOpen(false);
  }
}
onBeforeUnmount(() => {
  if (dialogEl.value?.open) dialogEl.value.close();
});
</script>

<template>
  <slot name="trigger" :open="() => setOpen(true)" />
  <dialog
    ref="dialogEl"
    data-slot="dialog-content"
    :aria-labelledby="title ? titleId : undefined"
    :aria-describedby="description ? descId : undefined"
    :class="cn('ui-dialog__content', props.class)"
    style="margin: 0"
    @cancel="onCancel"
    @click="onBackdropClick"
  >
    <div class="ui-dialog__header">
      <h2 v-if="title" :id="titleId" data-slot="dialog-title" class="ui-dialog__title">
        {{ title }}
      </h2>
      <p
        v-if="description"
        :id="descId"
        data-slot="dialog-description"
        class="ui-dialog__description"
      >
        {{ description }}
      </p>
    </div>
    <slot :close="() => setOpen(false)" />
    <div v-if="$slots.footer" data-slot="dialog-footer" class="ui-dialog__footer">
      <slot name="footer" :close="() => setOpen(false)" />
    </div>
    <button
      v-if="showCloseButton"
      type="button"
      data-slot="dialog-close"
      class="ui-dialog__close"
      aria-label="Close"
      @click="setOpen(false)"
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
  </dialog>
</template>

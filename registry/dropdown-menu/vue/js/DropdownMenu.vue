<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
const props = defineProps({
  label: { default: undefined },
  items: { default: () => [] },
  class: { default: undefined },
});
const rootEl = ref(null);
const open = ref(false);
function onDocClick(event) {
  if (rootEl.value && !rootEl.value.contains(event.target)) {
    open.value = false;
  }
}
function onKeydown(event) {
  if (event.key === 'Escape') open.value = false;
}
function selectItem(item) {
  if (item.disabled) return;
  item.action?.();
  open.value = false;
}
onMounted(() => {
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onKeydown);
});
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
  <div ref="rootEl" style="position: relative; display: inline-block">
    <slot name="trigger" :toggle="() => (open = !open)" :open="open" />
    <div
      v-if="open"
      role="menu"
      data-slot="dropdown-menu-content"
      data-state="open"
      :class="cn('ui-dropdown-menu__content', props.class)"
      style="position: absolute; top: calc(100% + 6px); left: 0"
    >
      <div v-if="label" data-slot="dropdown-menu-label" class="ui-dropdown-menu__label">
        {{ label }}
      </div>
      <div v-if="label" class="ui-dropdown-menu__separator" />
      <button
        v-for="item in items"
        :key="item.label"
        type="button"
        role="menuitem"
        :disabled="item.disabled"
        :class="
          cn('ui-dropdown-menu__item', item.destructive && 'ui-dropdown-menu__item--destructive')
        "
        style="width: 100%; border: 0; background: transparent; text-align: left"
        @click="selectItem(item)"
      >
        <span>{{ item.label }}</span>
        <span v-if="item.shortcut" class="ui-dropdown-menu__shortcut">{{ item.shortcut }}</span>
      </button>
    </div>
  </div>
</template>

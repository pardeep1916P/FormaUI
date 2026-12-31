<script setup>
import { ref } from 'vue';
const props = defineProps({
  items: {},
  defaultValue: { default: undefined },
  class: { default: undefined },
});
const openItem = ref(props.defaultValue ?? null);
function toggle(value) {
  openItem.value = openItem.value === value ? null : value;
}
</script>

<template>
  <div data-slot="accordion" :class="cn('ui-accordion', props.class)">
    <div
      v-for="item in items"
      :key="item.value"
      data-slot="accordion-item"
      class="ui-accordion__item"
    >
      <h3 class="ui-accordion__header">
        <button
          type="button"
          data-slot="accordion-trigger"
          :aria-expanded="openItem === item.value"
          :data-state="openItem === item.value ? 'open' : 'closed'"
          class="ui-accordion__trigger"
          @click="toggle(item.value)"
        >
          <span>{{ item.trigger }}</span>
          <svg
            class="ui-accordion__chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div
        v-show="openItem === item.value"
        data-slot="accordion-content"
        :data-state="openItem === item.value ? 'open' : 'closed'"
        class="ui-accordion__content"
      >
        <div class="ui-accordion__content-inner">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

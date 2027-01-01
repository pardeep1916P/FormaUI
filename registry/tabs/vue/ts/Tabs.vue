<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '@formaui/core';

export interface TabItemDef {
  value: string;
  label: string;
  content: string;
}

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    defaultValue?: string;
    tabs: TabItemDef[];
    variant?: 'default' | 'line';
    class?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    variant: 'default',
    class: undefined,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const internal = ref(props.defaultValue ?? props.tabs[0]?.value ?? '');
const active = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));

function select(value: string) {
  if (props.modelValue === undefined) internal.value = value;
  emit('update:modelValue', value);
}
</script>

<template>
  <div data-slot="tabs" :class="cn('ui-tabs', 'ui-tabs--horizontal', props.class)">
    <div
      role="tablist"
      data-slot="tabs-list"
      :class="cn('ui-tabs__list', `ui-tabs__list--${variant}`)"
    >
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        role="tab"
        data-slot="tabs-trigger"
        :aria-selected="active === tab.value"
        :data-state="active === tab.value ? 'active' : 'inactive'"
        class="ui-tabs__trigger"
        @click="select(tab.value)"
      >
        {{ tab.label }}
      </button>
    </div>
    <div
      v-for="tab in tabs"
      v-show="active === tab.value"
      :key="tab.value"
      role="tabpanel"
      data-slot="tabs-content"
      class="ui-tabs__content"
    >
      <slot :name="tab.value" :tab="tab">
        <div class="ui-card" style="padding: 1rem">
          <p
            style="margin: 0; color: var(--ui-color-muted-foreground); font-size: var(--ui-text-sm)"
          >
            {{ tab.content }}
          </p>
        </div>
      </slot>
    </div>
  </div>
</template>

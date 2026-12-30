<script setup lang="ts">
import { computed } from 'vue';
import { getButtonClasses } from '../common/classes';
import {
  BUTTON_DEFAULTS,
  type ButtonSize,
  type ButtonType,
  type ButtonVariant,
} from '../spec/contract';

export interface VueButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
}

const props = withDefaults(defineProps<VueButtonProps>(), {
  variant: BUTTON_DEFAULTS.variant,
  size: BUTTON_DEFAULTS.size,
  type: BUTTON_DEFAULTS.type,
  disabled: BUTTON_DEFAULTS.disabled,
  loading: BUTTON_DEFAULTS.loading,
  loadingLabel: BUTTON_DEFAULTS.loadingLabel,
});

const isDisabled = computed(() => props.disabled || props.loading);

const buttonClasses = computed(() =>
  getButtonClasses({
    variant: props.variant,
    size: props.size,
    loading: props.loading,
  }),
);
</script>

<template>
  <button
    :type="props.type"
    :disabled="isDisabled"
    :aria-busy="props.loading ? 'true' : undefined"
    :class="buttonClasses"
  >
    <template v-if="props.loading">
      <span class="fu-button__spinner" aria-hidden="true" />
      <span class="fu-sr-only">{{ props.loadingLabel }}</span>
    </template>
    <slot v-if="props.size === 'icon'" />
    <span v-else class="fu-button__label">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue';
import { cx } from '../../../core/src';
import {
  getInputControlClasses,
  getInputDescribedBy,
  getInputErrorMessage,
  getInputFieldClasses,
  getInputIds,
} from '../common/classes';
import { INPUT_DEFAULTS, type InputType } from '../spec/contract';

defineOptions({ inheritAttrs: false });

export interface VueInputProps {
  modelValue?: string | number;
  id?: string;
  type?: InputType;
  label?: string;
  hideLabel?: boolean;
  description?: string;
  error?: string | boolean;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  name?: string;
  wrapperClass?: string;
}

const props = withDefaults(defineProps<VueInputProps>(), {
  type: INPUT_DEFAULTS.type,
  hideLabel: INPUT_DEFAULTS.hideLabel,
  error: INPUT_DEFAULTS.error,
  required: INPUT_DEFAULTS.required,
  disabled: INPUT_DEFAULTS.disabled,
  readonly: false,
});

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void;
  (event: 'input', value: Event): void;
}>();

const attrs = useAttrs();
const generatedId = useId();
const baseId = computed(() => props.id ?? generatedId);
const ids = computed(() => getInputIds(baseId.value));
const errorMessage = computed(() => getInputErrorMessage(props.error));
const hasError = computed(() => Boolean(errorMessage.value) || props.error === true);

const callerDescribedBy = computed(() =>
  typeof attrs['aria-describedby'] === 'string' ? attrs['aria-describedby'] : undefined,
);

const describedBy = computed(() =>
  getInputDescribedBy(
    baseId.value,
    Boolean(props.description),
    Boolean(errorMessage.value),
    callerDescribedBy.value,
  ),
);

const fieldClasses = computed(() =>
  getInputFieldClasses({
    hasError: hasError.value,
    disabled: props.disabled,
    readOnly: props.readonly,
    wrapperClass: props.wrapperClass,
  }),
);

const controlClasses = computed(() => getInputControlClasses());

const inputAttrs = computed(() => {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'aria-describedby') {
      rest[key] = value;
    }
  }
  return rest;
});

function handleInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
  emit('input', event);
}
</script>

<template>
  <div :class="fieldClasses">
    <label
      v-if="props.label"
      :for="ids.inputId"
      :class="cx('fu-input-field__label', props.hideLabel && 'fu-sr-only')"
    >
      {{ props.label }}
      <span v-if="props.required" class="fu-input-field__required" aria-hidden="true">*</span>
    </label>
    <input
      v-bind="inputAttrs"
      :id="ids.inputId"
      :type="props.type"
      :name="props.name"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      :required="props.required"
      :disabled="props.disabled"
      :readonly="props.readonly"
      :aria-invalid="hasError ? 'true' : undefined"
      :aria-describedby="describedBy"
      :class="[controlClasses, attrs.class]"
      @input="handleInput"
    />
    <p v-if="props.description" :id="ids.descriptionId" class="fu-input-field__description">
      {{ props.description }}
    </p>
    <p v-if="errorMessage" :id="ids.errorId" class="fu-input-field__error" role="alert">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs, useId, watch } from 'vue';
import {
  getCheckboxClasses,
  getCheckboxDescribedBy,
  getCheckboxErrorMessage,
  getCheckboxIds,
} from '../common/classes';
import { CHECKBOX_DEFAULTS } from '../spec/contract';

defineOptions({ inheritAttrs: false });

export interface VueCheckboxProps {
  modelValue?: boolean;
  defaultChecked?: boolean;
  id?: string;
  label?: string;
  description?: string;
  error?: string | boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  wrapperClass?: string;
}

const props = withDefaults(defineProps<VueCheckboxProps>(), {
  modelValue: undefined,
  defaultChecked: CHECKBOX_DEFAULTS.defaultChecked,
  error: CHECKBOX_DEFAULTS.error,
  indeterminate: CHECKBOX_DEFAULTS.indeterminate,
  disabled: CHECKBOX_DEFAULTS.disabled,
  required: CHECKBOX_DEFAULTS.required,
});

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void;
  (event: 'change', value: Event): void;
}>();

const attrs = useAttrs();
const generatedId = useId();
const inputRef = ref<HTMLInputElement | null>(null);
const internalChecked = ref(props.defaultChecked);

const isControlled = computed(() => props.modelValue !== undefined);
const isChecked = computed(() =>
  isControlled.value ? Boolean(props.modelValue) : internalChecked.value,
);

const baseId = computed(() => props.id ?? generatedId);
const ids = computed(() => getCheckboxIds(baseId.value));
const errorMessage = computed(() => getCheckboxErrorMessage(props.error));
const hasError = computed(() => Boolean(errorMessage.value) || props.error === true);

const callerDescribedBy = computed(() =>
  typeof attrs['aria-describedby'] === 'string' ? attrs['aria-describedby'] : undefined,
);

const describedBy = computed(() =>
  getCheckboxDescribedBy(
    baseId.value,
    Boolean(props.description),
    Boolean(errorMessage.value),
    callerDescribedBy.value,
  ),
);

const rootClasses = computed(() =>
  getCheckboxClasses({
    checked: isChecked.value,
    indeterminate: props.indeterminate,
    disabled: props.disabled,
    hasError: hasError.value,
    wrapperClass: props.wrapperClass,
  }),
);

const inputAttrs = computed(() => {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key !== 'class' && key !== 'aria-describedby') {
      rest[key] = value;
    }
  }
  return rest;
});

watch(
  [inputRef, () => props.indeterminate, isChecked],
  () => {
    if (inputRef.value) {
      inputRef.value.indeterminate = props.indeterminate;
    }
  },
  { immediate: true },
);

function handleChange(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (!isControlled.value) {
    internalChecked.value = target.checked;
  }
  emit('update:modelValue', target.checked);
  emit('change', event);
}
</script>

<template>
  <div :class="rootClasses">
    <div class="fu-checkbox__row">
      <span class="fu-checkbox__control">
        <input
          v-bind="inputAttrs"
          ref="inputRef"
          :id="ids.inputId"
          type="checkbox"
          :name="props.name"
          :value="props.value"
          :checked="isChecked"
          :required="props.required"
          :disabled="props.disabled"
          :aria-checked="props.indeterminate ? 'mixed' : undefined"
          :aria-invalid="hasError ? 'true' : undefined"
          :aria-describedby="describedBy"
          :class="['fu-checkbox__input', attrs.class]"
          @change="handleChange"
        />
        <span class="fu-checkbox__indicator" aria-hidden="true">
          <svg v-if="props.indeterminate" viewBox="0 0 16 16" fill="none" class="fu-checkbox__icon">
            <path d="M3.5 8h9" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <svg v-else-if="isChecked" viewBox="0 0 16 16" fill="none" class="fu-checkbox__icon">
            <path
              d="M3.25 8.5L6.5 11.75L12.75 4.75"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </span>
      <div v-if="props.label || props.description" class="fu-checkbox__text">
        <label v-if="props.label" :for="ids.inputId" class="fu-checkbox__label">
          {{ props.label }}
          <span v-if="props.required" class="fu-checkbox__required" aria-hidden="true">*</span>
        </label>
        <p v-if="props.description" :id="ids.descriptionId" class="fu-checkbox__description">
          {{ props.description }}
        </p>
      </div>
    </div>
    <p v-if="errorMessage" :id="ids.errorId" class="fu-checkbox__error" role="alert">
      {{ errorMessage }}
    </p>
  </div>
</template>

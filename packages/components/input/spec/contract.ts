export const INPUT_TYPES = ['text', 'email', 'password', 'number', 'search'] as const;

export type InputType = (typeof INPUT_TYPES)[number];

export interface InputBaseProps {
  id?: string;
  type?: InputType;
  label?: string;
  hideLabel?: boolean;
  description?: string;
  error?: string | boolean;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
}

export const INPUT_DEFAULTS = {
  type: 'text' as InputType,
  hideLabel: false,
  error: false,
  required: false,
  disabled: false,
} as const;

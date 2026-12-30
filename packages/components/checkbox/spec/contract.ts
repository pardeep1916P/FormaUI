export interface CheckboxBaseProps {
  id?: string;
  label?: string;
  description?: string;
  error?: string | boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  defaultChecked?: boolean;
}

export const CHECKBOX_DEFAULTS = {
  indeterminate: false,
  disabled: false,
  required: false,
  error: false,
  defaultChecked: false,
} as const;

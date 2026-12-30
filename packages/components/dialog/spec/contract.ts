export interface DialogBaseProps {
  open?: boolean;
  defaultOpen?: boolean;
}

export interface DialogContentBaseProps {
  closeOnEscape?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  closeLabel?: string;
}

export const DIALOG_DEFAULTS = {
  defaultOpen: false,
  closeOnEscape: true,
  closeOnBackdrop: true,
  showCloseButton: true,
  closeLabel: 'Close dialog',
} as const;

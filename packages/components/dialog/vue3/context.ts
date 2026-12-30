import { inject, type ComputedRef, type InjectionKey } from 'vue';

export interface VueDialogContext {
  open: ComputedRef<boolean>;
  setOpen: (nextOpen: boolean) => void;
  contentId: string;
  titleId: string;
  descriptionId: string;
  hasTitle: ComputedRef<boolean>;
  hasDescription: ComputedRef<boolean>;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
}

export const DIALOG_CONTEXT_KEY: InjectionKey<VueDialogContext> = Symbol('FormaDialogContext');

export function useDialogContext(componentName: string): VueDialogContext {
  const ctx = inject(DIALOG_CONTEXT_KEY);
  if (!ctx) {
    throw new Error(`${componentName} must be rendered inside <Dialog>.`);
  }
  return ctx;
}

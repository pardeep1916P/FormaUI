import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { getDialogClasses, getDialogIds, getDialogPartClass } from '../common/classes';
import {
  DIALOG_DEFAULTS,
  type DialogBaseProps,
  type DialogContentBaseProps,
} from '../spec/contract';

interface DialogContextValue {
  open: boolean;
  setOpen: (nextOpen: boolean) => void;
  contentId: string;
  titleId: string;
  descriptionId: string;
  hasTitle: boolean;
  hasDescription: boolean;
  registerTitle: () => () => void;
  registerDescription: () => () => void;
}

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(componentName: string): DialogContextValue {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error(`${componentName} must be rendered inside <Dialog>.`);
  }
  return ctx;
}

export interface DialogProps extends DialogBaseProps {
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

export function Dialog({
  open,
  defaultOpen = DIALOG_DEFAULTS.defaultOpen,
  onOpenChange,
  children,
}: DialogProps) {
  const generatedId = useId();
  const ids = useMemo(() => getDialogIds(generatedId), [generatedId]);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [titleCount, setTitleCount] = useState(0);
  const [descriptionCount, setDescriptionCount] = useState(0);

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );

  const registerTitle = useCallback(() => {
    setTitleCount((count) => count + 1);
    return () => setTitleCount((count) => Math.max(0, count - 1));
  }, []);

  const registerDescription = useCallback(() => {
    setDescriptionCount((count) => count + 1);
    return () => setDescriptionCount((count) => Math.max(0, count - 1));
  }, []);

  const value = useMemo<DialogContextValue>(
    () => ({
      open: isOpen,
      setOpen,
      contentId: ids.contentId,
      titleId: ids.titleId,
      descriptionId: ids.descriptionId,
      hasTitle: titleCount > 0,
      hasDescription: descriptionCount > 0,
      registerTitle,
      registerDescription,
    }),
    [
      isOpen,
      setOpen,
      ids.contentId,
      ids.titleId,
      ids.descriptionId,
      titleCount,
      descriptionCount,
      registerTitle,
      registerDescription,
    ],
  );

  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

Dialog.displayName = 'FormaDialog';

export type DialogTriggerProps = ComponentPropsWithoutRef<'button'>;

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger({ onClick, type = 'button', ...props }, ref) {
    const ctx = useDialogContext('DialogTrigger');

    function handleClick(event: MouseEvent<HTMLButtonElement>): void {
      onClick?.(event);
      if (!event.defaultPrevented) {
        ctx.setOpen(true);
      }
    }

    return (
      <button
        {...props}
        ref={ref}
        type={type}
        aria-haspopup="dialog"
        aria-expanded={ctx.open}
        aria-controls={ctx.contentId}
        onClick={handleClick}
      />
    );
  },
);

DialogTrigger.displayName = 'FormaDialogTrigger';

export interface DialogContentProps
  extends Omit<ComponentPropsWithoutRef<'dialog'>, 'open'>, DialogContentBaseProps {}

export const DialogContent = forwardRef<HTMLDialogElement, DialogContentProps>(
  function DialogContent(
    {
      closeOnEscape = DIALOG_DEFAULTS.closeOnEscape,
      closeOnBackdrop = DIALOG_DEFAULTS.closeOnBackdrop,
      showCloseButton = DIALOG_DEFAULTS.showCloseButton,
      closeLabel = DIALOG_DEFAULTS.closeLabel,
      className,
      children,
      onCancel,
      onPointerDown,
      onClick,
      ...props
    },
    forwardedRef,
  ) {
    const ctx = useDialogContext('DialogContent');
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const previousOverflowRef = useRef<string | null>(null);
    const pointerDownOnBackdropRef = useRef(false);

    const setRef = useCallback(
      (node: HTMLDialogElement | null) => {
        dialogRef.current = node;
        if (typeof forwardedRef === 'function') {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef],
    );

    useEffect(() => {
      const dialog = dialogRef.current;
      if (!dialog || typeof document === 'undefined') {
        return;
      }

      if (ctx.open) {
        if (!dialog.open) {
          previousFocusRef.current =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
          previousOverflowRef.current = document.body.style.overflow;
          document.body.style.overflow = 'hidden';
          if (typeof dialog.showModal === 'function') {
            dialog.showModal();
          }
        }
      } else if (dialog.open) {
        dialog.close();
        if (previousOverflowRef.current !== null) {
          document.body.style.overflow = previousOverflowRef.current;
          previousOverflowRef.current = null;
        }
        if (previousFocusRef.current && previousFocusRef.current.isConnected) {
          previousFocusRef.current.focus();
          previousFocusRef.current = null;
        }
      }
    }, [ctx.open]);

    useEffect(() => {
      return () => {
        if (typeof document !== 'undefined' && previousOverflowRef.current !== null) {
          document.body.style.overflow = previousOverflowRef.current;
          previousOverflowRef.current = null;
        }
      };
    }, []);

    function handleCancel(event: SyntheticEvent<HTMLDialogElement, Event>): void {
      onCancel?.(event);
      const callerPrevented = event.defaultPrevented;
      event.preventDefault();
      if (closeOnEscape && !callerPrevented) {
        ctx.setOpen(false);
      }
    }

    function handlePointerDown(event: PointerEvent<HTMLDialogElement>): void {
      pointerDownOnBackdropRef.current = event.target === dialogRef.current;
      onPointerDown?.(event);
    }

    function handleClick(event: MouseEvent<HTMLDialogElement>): void {
      const clickedBackdrop =
        pointerDownOnBackdropRef.current && event.target === dialogRef.current;
      pointerDownOnBackdropRef.current = false;
      onClick?.(event);
      if (closeOnBackdrop && clickedBackdrop && !event.defaultPrevented) {
        ctx.setOpen(false);
      }
    }

    return (
      <dialog
        {...props}
        ref={setRef}
        id={ctx.contentId}
        aria-modal="true"
        aria-labelledby={ctx.hasTitle ? ctx.titleId : undefined}
        aria-describedby={ctx.hasDescription ? ctx.descriptionId : undefined}
        className={getDialogClasses(className)}
        onCancel={handleCancel}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <div className="fu-dialog__surface">
          {showCloseButton && (
            <button
              type="button"
              className="fu-dialog__close"
              aria-label={closeLabel}
              onClick={() => ctx.setOpen(false)}
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="fu-dialog__close-icon"
              >
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
          {children}
        </div>
      </dialog>
    );
  },
);

DialogContent.displayName = 'FormaDialogContent';

export type DialogHeaderProps = ComponentPropsWithoutRef<'div'>;

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div {...props} className={getDialogPartClass('header', className)} />;
}

DialogHeader.displayName = 'FormaDialogHeader';

export type DialogTitleProps = ComponentPropsWithoutRef<'h2'>;

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  const ctx = useDialogContext('DialogTitle');
  const { registerTitle } = ctx;

  useEffect(() => registerTitle(), [registerTitle]);

  return <h2 {...props} id={ctx.titleId} className={getDialogPartClass('title', className)} />;
}

DialogTitle.displayName = 'FormaDialogTitle';

export type DialogDescriptionProps = ComponentPropsWithoutRef<'p'>;

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  const ctx = useDialogContext('DialogDescription');
  const { registerDescription } = ctx;

  useEffect(() => registerDescription(), [registerDescription]);

  return (
    <p {...props} id={ctx.descriptionId} className={getDialogPartClass('description', className)} />
  );
}

DialogDescription.displayName = 'FormaDialogDescription';

export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;

export function DialogBody({ className, ...props }: DialogBodyProps) {
  return <div {...props} className={getDialogPartClass('body', className)} />;
}

DialogBody.displayName = 'FormaDialogBody';

export type DialogFooterProps = ComponentPropsWithoutRef<'div'>;

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div {...props} className={getDialogPartClass('footer', className)} />;
}

DialogFooter.displayName = 'FormaDialogFooter';

export type DialogCloseProps = ComponentPropsWithoutRef<'button'>;

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(function DialogClose(
  { onClick, type = 'button', ...props },
  ref,
) {
  const ctx = useDialogContext('DialogClose');

  function handleClick(event: MouseEvent<HTMLButtonElement>): void {
    onClick?.(event);
    if (!event.defaultPrevented) {
      ctx.setOpen(false);
    }
  }

  return <button {...props} ref={ref} type={type} onClick={handleClick} />;
});

DialogClose.displayName = 'FormaDialogClose';

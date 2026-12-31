import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';
import { cn } from '@formaui/core';

let dialogIdCounter = 0;

@Component({
  selector: 'ui-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #dialogEl
      data-slot="dialog-content"
      [attr.aria-labelledby]="title() ? titleId : null"
      [attr.aria-describedby]="description() ? descId : null"
      [class]="rootClass()"
      style="margin: 0"
      (cancel)="onCancel($event)"
      (click)="onBackdropClick($event)"
    >
      <div class="ui-dialog__header">
        @if (title()) {
          <h2 [id]="titleId" data-slot="dialog-title" class="ui-dialog__title">{{ title() }}</h2>
        }
        @if (description()) {
          <p [id]="descId" data-slot="dialog-description" class="ui-dialog__description">
            {{ description() }}
          </p>
        }
      </div>
      <ng-content />
      @if (showFooter()) {
        <div data-slot="dialog-footer" class="ui-dialog__footer">
          <ng-content select="[dialogFooter]" />
        </div>
      }
      @if (showCloseButton()) {
        <button
          type="button"
          data-slot="dialog-close"
          class="ui-dialog__close"
          aria-label="Close"
          (click)="open.set(false)"
        >
          <svg
            class="ui-dialog__close-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      }
    </dialog>
  `,
})
export class UiDialogComponent {
  readonly open = model<boolean>(false);
  readonly title = input<string>('');
  readonly description = input<string>('');
  readonly showFooter = input<boolean>(false);
  readonly showCloseButton = input<boolean>(true);
  readonly className = input<string>('', { alias: 'class' });

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');
  private readonly uid = `ui-dialog-${++dialogIdCounter}`;
  readonly titleId = `${this.uid}-title`;
  readonly descId = `${this.uid}-desc`;

  readonly rootClass = computed(() => cn('ui-dialog__content', this.className()));

  constructor() {
    effect(() => {
      const el = this.dialogRef()?.nativeElement;
      if (!el) return;
      if (this.open() && !el.open) el.showModal();
      else if (!this.open() && el.open) el.close();
    });
  }

  onCancel(event: Event): void {
    event.preventDefault();
    this.open.set(false);
  }

  onBackdropClick(event: MouseEvent): void {
    const el = this.dialogRef()?.nativeElement;
    if (el && event.target === el) this.open.set(false);
  }
}

import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { cn } from '@formaui/core';

@Component({
  selector: 'ui-checkbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      role="checkbox"
      data-slot="checkbox"
      [attr.aria-checked]="checked()"
      [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      [disabled]="disabled()"
      [class]="rootClass()"
      (click)="toggle()"
    >
      @if (checked()) {
        <span data-slot="checkbox-indicator" class="ui-checkbox__indicator">
          <svg
            class="ui-checkbox__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      }
    </button>
  `,
})
export class UiCheckboxComponent {
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly className = input<string>('', { alias: 'class' });

  readonly rootClass = computed(() => cn('ui-checkbox', this.className()));

  toggle(): void {
    if (this.disabled()) return;
    this.checked.update((value) => !value);
  }
}

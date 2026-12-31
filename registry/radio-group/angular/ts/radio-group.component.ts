import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { cn } from '@formaui/core';

export interface RadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-radio-group',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="radiogroup" data-slot="radio-group" [class]="rootClass()">
      @for (opt of options(); track opt.value) {
        <label
          style="
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            cursor: pointer;
          "
        >
          <button
            type="button"
            role="radio"
            data-slot="radio-group-item"
            [attr.aria-checked]="value() === opt.value"
            [attr.data-state]="value() === opt.value ? 'checked' : 'unchecked'"
            [disabled]="opt.disabled"
            class="ui-radio-group__item"
            (click)="select(opt)"
          >
            @if (value() === opt.value) {
              <span data-slot="radio-group-indicator" class="ui-radio-group__indicator">
                <svg class="ui-radio-group__dot" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </span>
            }
          </button>
          <span>{{ opt.label }}</span>
        </label>
      }
    </div>
  `,
})
export class UiRadioGroupComponent {
  readonly value = model<string>('');
  readonly options = input.required<RadioOption[]>();
  readonly className = input<string>('', { alias: 'class' });

  readonly rootClass = computed(() => cn('ui-radio-group', this.className()));

  select(opt: RadioOption): void {
    if (opt.disabled) return;
    this.value.set(opt.value);
  }
}

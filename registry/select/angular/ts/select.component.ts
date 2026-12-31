import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { cn } from '@formaui/core';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <select
      data-slot="select-trigger"
      [attr.data-size]="size()"
      [value]="value()"
      [disabled]="disabled()"
      [class]="rootClass()"
      (change)="onChange($event)"
    >
      @if (placeholder()) {
        <option value="" disabled>{{ placeholder() }}</option>
      }
      @for (opt of options(); track opt.value) {
        <option [value]="opt.value" [disabled]="opt.disabled">{{ opt.label }}</option>
      }
    </select>
  `,
})
export class UiSelectComponent {
  readonly value = model<string>('');
  readonly options = input.required<SelectOption[]>();
  readonly placeholder = input<string>('Select an option');
  readonly disabled = input<boolean>(false);
  readonly size = input<'sm' | 'default'>('default');
  readonly className = input<string>('', { alias: 'class' });

  readonly rootClass = computed(() =>
    cn('ui-select__trigger', `ui-select__trigger--size-${this.size()}`, this.className()),
  );

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target) this.value.set(target.value);
  }
}

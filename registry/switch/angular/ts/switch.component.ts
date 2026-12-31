import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { cn } from '@formaui/core';

@Component({
  selector: 'ui-switch',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      role="switch"
      data-slot="switch"
      [attr.data-size]="size()"
      [attr.aria-checked]="checked()"
      [attr.data-state]="checked() ? 'checked' : 'unchecked'"
      [disabled]="disabled()"
      [class]="rootClass()"
      (click)="toggle()"
    >
      <span data-slot="switch-thumb" class="ui-switch__thumb"></span>
    </button>
  `,
})
export class UiSwitchComponent {
  readonly checked = model<boolean>(false);
  readonly size = input<'sm' | 'default'>('default');
  readonly disabled = input<boolean>(false);
  readonly className = input<string>('', { alias: 'class' });

  readonly rootClass = computed(() =>
    cn('ui-switch', `ui-switch--size-${this.size()}`, this.className()),
  );

  toggle(): void {
    if (this.disabled()) return;
    this.checked.update((value) => !value);
  }
}

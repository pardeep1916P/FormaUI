import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '@formaui/core';

@Component({
  selector: 'input[uiInput]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'input',
    '[class]': 'hostClass()',
  },
  template: '',
})
export class UiInputComponent {
  readonly className = input<string>('', { alias: 'class' });

  readonly hostClass = computed(() => cn('ui-input', this.className()));
}

import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '@formaui/core';

@Component({
  selector: 'textarea[uiTextarea]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'textarea',
    '[class]': 'hostClass()',
  },
  template: '',
})
export class UiTextareaComponent {
  readonly className = input<string>('', { alias: 'class' });

  readonly hostClass = computed(() => cn('ui-textarea', this.className()));
}

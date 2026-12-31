import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '@formaui/core';

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
export type ButtonSize =
  | 'default'
  | 'xs'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg';

@Component({
  selector: 'button[uiButton], a[uiButton]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'button',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class UiButtonComponent {
  readonly variant = input<ButtonVariant>('default');
  readonly size = input<ButtonSize>('default');
  readonly className = input<string>('', { alias: 'class' });

  readonly hostClass = computed(() =>
    cn(
      'ui-button',
      `ui-button--${this.variant()}`,
      `ui-button--size-${this.size()}`,
      this.className(),
    ),
  );
}

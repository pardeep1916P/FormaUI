import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '@formaui/core';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

@Component({
  selector: 'span[uiBadge], ui-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'badge',
    '[attr.data-variant]': 'variant()',
    '[class]': 'hostClass()',
  },
  template: `<ng-content />`,
})
export class UiBadgeComponent {
  readonly variant = input<BadgeVariant>('default');
  readonly className = input<string>('', { alias: 'class' });

  readonly hostClass = computed(() =>
    cn('ui-badge', `ui-badge--${this.variant()}`, this.className()),
  );
}

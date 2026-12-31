import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { cn } from '@formaui/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div data-slot="card" [class]="rootClass()">
      @if (title() || description()) {
        <div class="ui-card__header">
          @if (title()) {
            <div data-slot="card-title" class="ui-card__title">{{ title() }}</div>
          }
          @if (description()) {
            <div data-slot="card-description" class="ui-card__description">
              {{ description() }}
            </div>
          }
        </div>
      }
      <div data-slot="card-content" class="ui-card__content">
        <ng-content />
      </div>
      @if (showFooter()) {
        <div data-slot="card-footer" class="ui-card__footer">
          <ng-content select="[cardFooter]" />
        </div>
      }
    </div>
  `,
})
export class UiCardComponent {
  readonly title = input<string>('');
  readonly description = input<string>('');
  readonly showFooter = input<boolean>(false);
  readonly className = input<string>('', { alias: 'class' });

  readonly rootClass = computed(() => cn('ui-card', this.className()));
}

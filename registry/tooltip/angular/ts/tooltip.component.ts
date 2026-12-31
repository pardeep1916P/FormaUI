import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { cn } from '@formaui/core';

let tooltipIdCounter = 0;

@Component({
  selector: 'ui-tooltip',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      style="position: relative; display: inline-flex"
      (mouseenter)="visible.set(true)"
      (mouseleave)="visible.set(false)"
      (focusin)="visible.set(true)"
      (focusout)="visible.set(false)"
    >
      <span [attr.aria-describedby]="visible() ? id : null">
        <ng-content />
      </span>
      @if (visible()) {
        <span
          [id]="id"
          role="tooltip"
          data-slot="tooltip-content"
          data-state="instant-open"
          [class]="contentClass()"
          style="
            position: absolute;
            bottom: calc(100% + 6px);
            left: 50%;
            transform: translateX(-50%);
            white-space: nowrap;
          "
        >
          {{ text() }}
        </span>
      }
    </span>
  `,
})
export class UiTooltipComponent {
  readonly text = input.required<string>();
  readonly className = input<string>('', { alias: 'class' });

  readonly id = `ui-tooltip-${++tooltipIdCounter}`;
  readonly visible = signal<boolean>(false);

  readonly contentClass = computed(() => cn('ui-tooltip__content', this.className()));
}

import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { cn } from '@formaui/core';

export interface TabItem {
  value: string;
  label: string;
  content: string;
}

@Component({
  selector: 'ui-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div data-slot="tabs" [class]="rootClass()">
      <div role="tablist" data-slot="tabs-list" [class]="listClass()">
        @for (tab of tabs(); track tab.value) {
          <button
            type="button"
            role="tab"
            data-slot="tabs-trigger"
            [attr.aria-selected]="active() === tab.value"
            [attr.data-state]="active() === tab.value ? 'active' : 'inactive'"
            class="ui-tabs__trigger"
            (click)="select(tab.value)"
          >
            {{ tab.label }}
          </button>
        }
      </div>
      @for (tab of tabs(); track tab.value) {
        @if (active() === tab.value) {
          <div
            role="tabpanel"
            data-slot="tabs-content"
            data-state="active"
            class="ui-tabs__content"
          >
            <div class="ui-card" style="padding: 1rem">{{ tab.content }}</div>
          </div>
        }
      }
    </div>
  `,
})
export class UiTabsComponent {
  readonly tabs = input.required<TabItem[]>();
  readonly defaultValue = input<string | undefined>(undefined);
  readonly variant = input<'default' | 'line'>('default');
  readonly className = input<string>('', { alias: 'class' });

  private readonly selected = signal<string | null>(null);

  readonly rootClass = computed(() => cn('ui-tabs', 'ui-tabs--horizontal', this.className()));
  readonly listClass = computed(() => cn('ui-tabs__list', `ui-tabs__list--${this.variant()}`));
  readonly active = computed(
    () => this.selected() ?? this.defaultValue() ?? this.tabs()[0]?.value ?? '',
  );

  select(value: string): void {
    this.selected.set(value);
  }
}

import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { cn } from '@formaui/core';

export interface AccordionItemDef {
  value: string;
  trigger: string;
  content: string;
}

@Component({
  selector: 'ui-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div data-slot="accordion" [class]="rootClass()">
      @for (item of items(); track item.value) {
        <div data-slot="accordion-item" class="ui-accordion__item">
          <h3 class="ui-accordion__header">
            <button
              type="button"
              data-slot="accordion-trigger"
              [attr.aria-expanded]="openItem() === item.value"
              [attr.data-state]="openItem() === item.value ? 'open' : 'closed'"
              class="ui-accordion__trigger"
              (click)="toggle(item.value)"
            >
              <span>{{ item.trigger }}</span>
              <svg
                class="ui-accordion__chevron"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          @if (openItem() === item.value) {
            <div data-slot="accordion-content" data-state="open" class="ui-accordion__content">
              <div class="ui-accordion__content-inner">{{ item.content }}</div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class UiAccordionComponent {
  readonly items = input.required<AccordionItemDef[]>();
  readonly defaultValue = input<string | undefined>(undefined);
  readonly className = input<string>('', { alias: 'class' });

  private readonly override = signal<string | null | undefined>(undefined);

  readonly rootClass = computed(() => cn('ui-accordion', this.className()));
  readonly openItem = computed(() => {
    const manual = this.override();
    if (manual !== undefined) return manual;
    return this.defaultValue() ?? null;
  });

  toggle(value: string): void {
    this.override.set(this.openItem() === value ? null : value);
  }
}

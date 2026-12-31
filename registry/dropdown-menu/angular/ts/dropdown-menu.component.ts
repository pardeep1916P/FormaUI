import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { cn } from '@formaui/core';

export interface DropdownMenuItemDef {
  label: string;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  action?: () => void;
}

@Component({
  selector: 'ui-dropdown-menu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
  template: `
    <div style="position: relative; display: inline-block">
      <button
        type="button"
        class="ui-button ui-button--outline ui-button--size-default"
        aria-haspopup="menu"
        [attr.aria-expanded]="open()"
        (click)="toggle()"
      >
        {{ triggerLabel() }}
      </button>
      @if (open()) {
        <div
          role="menu"
          data-slot="dropdown-menu-content"
          data-state="open"
          [class]="contentClass()"
          style="position: absolute; top: calc(100% + 6px); left: 0"
        >
          @if (label()) {
            <div data-slot="dropdown-menu-label" class="ui-dropdown-menu__label">{{ label() }}</div>
            <div class="ui-dropdown-menu__separator"></div>
          }
          @for (item of items(); track item.label) {
            <button
              type="button"
              role="menuitem"
              [disabled]="item.disabled"
              [class]="itemClass(item)"
              style="width: 100%; border: 0; background: transparent; text-align: left"
              (click)="select(item)"
            >
              <span>{{ item.label }}</span>
              @if (item.shortcut) {
                <span class="ui-dropdown-menu__shortcut">{{ item.shortcut }}</span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class UiDropdownMenuComponent {
  readonly triggerLabel = input<string>('Open Menu');
  readonly label = input<string>('');
  readonly items = input.required<DropdownMenuItemDef[]>();
  readonly className = input<string>('', { alias: 'class' });

  private readonly hostRef = inject(ElementRef<HTMLElement>);
  readonly open = signal<boolean>(false);

  readonly contentClass = computed(() => cn('ui-dropdown-menu__content', this.className()));

  toggle(): void {
    this.open.update((value) => !value);
  }

  close(): void {
    this.open.set(false);
  }

  select(item: DropdownMenuItemDef): void {
    if (item.disabled) return;
    item.action?.();
    this.close();
  }

  itemClass(item: DropdownMenuItemDef): string {
    return cn('ui-dropdown-menu__item', item.destructive && 'ui-dropdown-menu__item--destructive');
  }

  onDocumentClick(event: MouseEvent): void {
    if (!this.open()) return;
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) this.close();
  }
}

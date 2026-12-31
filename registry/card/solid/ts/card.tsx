import { Show, type JSX } from 'solid-js';
import { cn } from '@formaui/core';

export interface CardProps {
  title?: string;
  description?: string;
  class?: string;
  children?: JSX.Element;
  footer?: JSX.Element;
}

export function Card(props: CardProps) {
  return (
    <div data-slot="card" class={cn('ui-card', props.class)}>
      <Show when={props.title || props.description}>
        <div class="ui-card__header">
          <Show when={props.title}>
            <div data-slot="card-title" class="ui-card__title">
              {props.title}
            </div>
          </Show>
          <Show when={props.description}>
            <div data-slot="card-description" class="ui-card__description">
              {props.description}
            </div>
          </Show>
        </div>
      </Show>
      <Show when={props.children}>
        <div data-slot="card-content" class="ui-card__content">
          {props.children}
        </div>
      </Show>
      <Show when={props.footer}>
        <div data-slot="card-footer" class="ui-card__footer">
          {props.footer}
        </div>
      </Show>
    </div>
  );
}

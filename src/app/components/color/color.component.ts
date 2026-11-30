import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

const DEFAULT_COLOR = 'lightgray';

@Component({
  selector: 'app-color',
  templateUrl: './color.component.html',
})
export class ColorComponent {
  protected readonly color = signal(DEFAULT_COLOR);
  protected readonly inputValue = signal('');

  protected onInput(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    const value = target.value.trim();
    this.inputValue.set(value);
    this.color.set(value || DEFAULT_COLOR);
  }

  protected reset(): void {
    this.inputValue.set('');
    this.color.set(DEFAULT_COLOR);
  }
}

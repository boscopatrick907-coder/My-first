import { Directive, signal } from '@angular/core';

@Directive({
  selector: '[appSelection]',
  host: {
    '(click)': 'selected.update((v) => !v)',
    '[style.outline]': "selected() ? '3px solid #3178c6' : ''",
  },
})
export class Selection {
  selected = signal(false);
}

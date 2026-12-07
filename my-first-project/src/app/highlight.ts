import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
    '[style.background]': "active() ? color() : ''",
  },
})
export class Highlight {
  color = input('#fff3cd');
  active = signal(false);
}

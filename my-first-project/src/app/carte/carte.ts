import { Component, computed, inject, input } from '@angular/core';
import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { Student } from '../student';
import { Directory } from '../directory';
import { HonoursPipe } from '../honours-pipe';
import { InitialsPipe } from '../initials-pipe';
import { TruncatePipe } from '../truncate-pipe';
import { Highlight } from '../highlight';
import { Selection } from '../selection';

@Component({
  imports: [UpperCasePipe, DecimalPipe, HonoursPipe, InitialsPipe, TruncatePipe, Highlight, Selection],
  selector: 'app-carte',
  styleUrl: './carte.css',
  templateUrl: './carte.html',
})
export class Carte {
  student = input.required<Student>();
  passed = computed(() => this.student().average >= 10);

  // Session 10 - Step 5: no more output(), the card calls the service itself
  private readonly directory = inject(Directory);

  onRemove() {
    this.directory.remove(this.student().id);
  }

  // Session 10 - Exercise 10: -1 / +1 buttons
  changeAverage(delta: number) {
    this.directory.changeAverage(this.student().id, delta);
  }
}

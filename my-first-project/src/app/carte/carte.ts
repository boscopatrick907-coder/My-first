import { Component, computed, input, output } from '@angular/core';
import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { Student } from '../student';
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
  removeClick = output<number>();
  bonus = output<number>();
  passed = computed(() => this.student().average >= 10);

  onRemove() {
    this.removeClick.emit(this.student().id);
  }

  onBonus() {
    this.bonus.emit(this.student().id);
  }
}

import { Component, input, output } from '@angular/core';
import { Student } from '../student';

@Component({
  imports: [],
  selector: 'app-carte',
  styleUrl: './carte.css',
  templateUrl: './carte.html',
})
export class Carte {
  student = input.required<Student>();
  removeClick = output<number>();
  // Session 7 - Exercise 8
  bonus = output<number>();

  onRemove() {
    this.removeClick.emit(this.student().id);
  }

  onBonus() {
    this.bonus.emit(this.student().id);
  }
}

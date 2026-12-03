import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './student';
import { Carte } from './carte/carte';
import { CarteProfil } from './carte-profil/carte-profil';

@Component({
  imports: [RouterOutlet, Carte, CarteProfil],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Class directory');

  students = signal<Student[]>([
    { id: 1, name: 'Ada Lovelace', major: 'SE', average: 15.5 },
    { id: 2, name: 'Alan Turing', major: 'AI', average: 17 },
    { id: 3, name: 'Grace Hopper', major: 'NS', average: 8.5 },
  ]);

  // Session 7 - Step 5: remove a student
  remove(id: number) {
    this.students.update((list) => list.filter((e) => e.id !== id));
  }

  // Session 7 - Step 6: add a student
  add(field: HTMLInputElement) {
    const name = field.value.trim();
    if (name === '') return;
    const added: Student = { id: Date.now(), name, major: 'SE', average: 10 };
    this.students.update((list) => [...list, added]);
    field.value = '';
  }

  // Session 7 - Exercise 6: class average
  classAverage(): number {
    const list = this.students();
    if (list.length === 0) return 0;
    const total = list.reduce((sum, e) => sum + e.average, 0);
    return total / list.length;
  }

  // Session 7 - Exercise 8: +1 point
  addPoint(id: number) {
    this.students.update((list) =>
      list.map((e) => (e.id === id ? { ...e, average: e.average + 1 } : e)),
    );
  }
}

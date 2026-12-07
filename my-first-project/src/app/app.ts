import { Component, computed, effect, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, PercentPipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Student } from './student';
import { Carte } from './carte/carte';
import { CarteProfil } from './carte-profil/carte-profil';

// Session 8 - Exercise 10: the initial class, declared outside the class
const INITIAL_CLASS: Student[] = [
  { id: 1, name: 'Ada Lovelace', major: 'SE', average: 15.5 },
  { id: 2, name: 'Alan Turing', major: 'AI', average: 17 },
  { id: 3, name: 'Grace Hopper', major: 'NS', average: 8.5 },
];

@Component({
  imports: [
    RouterOutlet,
    Carte,
    CarteProfil,
    DecimalPipe,
    PercentPipe,
    CurrencyPipe,
    DatePipe,
    JsonPipe,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Class directory');

  students = signal<Student[]>(INITIAL_CLASS);

  // Session 8 - Step 1: search field
  search = signal('');
  // Session 8 - Step 4: "Failed only" checkbox
  failedOnly = signal(false);

  // Session 8 - Steps 2 and 4: filtered list (3 dependencies)
  filteredStudents = computed(() => {
    const text = this.search().toLowerCase();
    return this.students().filter(
      (e) => e.name.toLowerCase().includes(text) && (!this.failedOnly() || e.average < 10),
    );
  });

  // Session 8 - Step 3: statistics
  passCount = computed(() => this.students().filter((e) => e.average >= 10).length);
  classAverage = computed(() => {
    const list = this.students();
    if (list.length === 0) return 0;
    const total = list.reduce((s, e) => s + e.average, 0);
    return total / list.length;
  });

  // Session 9 - Step 3: pass rate (0 to 1) and fees (450,000 FCFA per student)
  passRate = computed(() => {
    const total = this.students().length;
    return total === 0 ? 0 : this.passCount() / total;
  });
  totalFees = computed(() => this.students().length * 450000);

  // Session 9 - Step 4: months start at 0, so 9 = October
  startDate = new Date(2026, 9, 5);

  // Session 8 - Exercise 6: number of failed students
  failCount = computed(() => this.students().filter((e) => e.average < 10).length);

  // Session 8 - Exercise 8: top student
  top = computed(() => {
    const list = this.students();
    if (list.length === 0) return null;
    return list.reduce((best, e) => (e.average > best.average ? e : best));
  });

  constructor() {
    // Session 8 - Step 6: load, then save on every change
    const saved = localStorage.getItem('class');
    if (saved) {
      this.students.set(JSON.parse(saved));
    }
    effect(() => {
      const json = JSON.stringify(this.students());
      localStorage.setItem('class', json);
    });

    // Session 8 - Exercise 9: console log
    effect(() => console.log('Enrolled:', this.students().length));
  }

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

  // Session 7 - Exercise 8: +1 point
  addPoint(id: number) {
    this.students.update((list) =>
      list.map((e) => (e.id === id ? { ...e, average: e.average + 1 } : e)),
    );
  }

  // Session 8 - Exercise 7: clear the search
  clear(field: HTMLInputElement) {
    this.search.set('');
    field.value = '';
  }

  // Session 8 - Exercise 10: reset the class
  reset() {
    localStorage.removeItem('class');
    this.students.set(INITIAL_CLASS);
  }
}

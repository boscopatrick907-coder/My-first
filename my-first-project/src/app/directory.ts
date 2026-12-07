import { computed, effect, inject, Service, signal } from '@angular/core';
import { Student } from './student';
import { Logbook } from './logbook';

// Session 8 - Exercise 10: the initial class (moved here from App in Session 10)
const INITIAL_CLASS: Student[] = [
  { id: 1, name: 'Ada Lovelace', major: 'SE', average: 15.5 },
  { id: 2, name: 'Alan Turing', major: 'AI', average: 17 },
  { id: 3, name: 'Grace Hopper', major: 'NS', average: 8.5 },
];

// Session 10 - Step 1: the service holds the data and the business rules
@Service()
export class Directory {
  // Session 10 - Exercise 8: Directory uses another service
  private readonly logbook = inject(Logbook);

  // Session 10 - Step 2: private signal, published read-only
  private readonly data = signal<Student[]>(INITIAL_CLASS);
  readonly students = this.data.asReadonly();

  // Session 10 - Step 3: the computations move from App to the service
  passCount = computed(() => this.students().filter((e) => e.average >= 10).length);
  failCount = computed(() => this.students().filter((e) => e.average < 10).length);
  classAverage = computed(() => {
    const list = this.students();
    if (list.length === 0) return 0;
    const total = list.reduce((s, e) => s + e.average, 0);
    return total / list.length;
  });
  passRate = computed(() => {
    const total = this.students().length;
    return total === 0 ? 0 : this.passCount() / total;
  });
  totalFees = computed(() => this.students().length * 450000);

  // Session 10 - Exercise 7: top student (null when the list is empty)
  top = computed(() => {
    const list = this.students();
    if (list.length === 0) return null;
    return list.reduce((best, e) => (e.average > best.average ? e : best));
  });

  // Session 10 - Step 1 (2/3): cut from App, pasted here unchanged
  constructor() {
    const saved = localStorage.getItem('class');
    if (saved) {
      this.data.set(JSON.parse(saved));
    }
    effect(() => {
      const json = JSON.stringify(this.students());
      localStorage.setItem('class', json);
    });
  }

  // Session 10 - Step 1 (3/3): the methods
  remove(id: number) {
    const removed = this.data().find((e) => e.id === id);
    this.data.update((list) => list.filter((e) => e.id !== id));
    if (removed) {
      this.logbook.record('Removed: ' + removed.name);
    }
  }

  add(name: string) {
    const text = name.trim();
    if (text === '') return;
    this.data.update((list) => [...list, { id: Date.now(), name: text, major: 'SE', average: 10 }]);
    this.logbook.record('Added: ' + text);
  }

  // Session 10 - Exercise 10: change an average, kept between 0 and 20
  changeAverage(id: number, delta: number) {
    this.data.update((list) =>
      list.map((e) =>
        e.id === id ? { ...e, average: Math.min(20, Math.max(0, e.average + delta)) } : e,
      ),
    );
  }

  // Session 10 - Exercise 6: remove all
  clear() {
    this.data.set([]);
  }

  // Session 8 - Exercise 10: reset the class (moved here in Session 10)
  reset() {
    localStorage.removeItem('class');
    this.data.set(INITIAL_CLASS);
  }
}

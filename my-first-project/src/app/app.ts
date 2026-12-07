import { Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe, JsonPipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Carte } from './carte/carte';
import { CarteProfil } from './carte-profil/carte-profil';
import { Statistics } from './statistics/statistics';
import { Counter } from './counter/counter';
import { Directory } from './directory';
import { Logbook } from './logbook';

@Component({
  imports: [RouterOutlet, Carte, CarteProfil, Statistics, Counter, DatePipe, JsonPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Class directory');

  // Session 10 - Step 1: the data now lives in the Directory service
  protected readonly directory = inject(Directory);
  // Session 10 - Exercise 8: the history
  protected readonly logbook = inject(Logbook);

  // Session 8 - Step 1: search field
  search = signal('');
  // Session 8 - Step 4: "Failed only" checkbox
  failedOnly = signal(false);

  // Session 8 - Steps 2 and 4: filtered list (App only keeps what concerns the screen)
  filteredStudents = computed(() => {
    const text = this.search().toLowerCase();
    return this.directory
      .students()
      .filter((e) => e.name.toLowerCase().includes(text) && (!this.failedOnly() || e.average < 10));
  });

  // Session 9 - Step 4: months start at 0, so 9 = October
  startDate = new Date(2026, 9, 5);

  constructor() {
    // Session 8 - Exercise 9: console log
    effect(() => console.log('Enrolled:', this.directory.students().length));
  }

  // Session 10 - Step 1: App delegates to the service
  add(field: HTMLInputElement) {
    this.directory.add(field.value);
    field.value = '';
  }

  // Session 8 - Exercise 7: clear the search
  clear(field: HTMLInputElement) {
    this.search.set('');
    field.value = '';
  }
}

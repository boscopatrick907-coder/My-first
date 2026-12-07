import { Component, inject } from '@angular/core';
import { Directory } from '../directory';

// Session 10 - Exercise 9: two counters, one piece of data
@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly directory = inject(Directory);
}

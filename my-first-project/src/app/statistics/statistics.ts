import { Component, inject } from '@angular/core';
import { CurrencyPipe, DecimalPipe, PercentPipe } from '@angular/common';
import { Directory } from '../directory';

// Session 10 - Step 4: a second component shares the service
@Component({
  imports: [DecimalPipe, PercentPipe, CurrencyPipe],
  selector: 'app-statistics',
  styleUrl: './statistics.css',
  templateUrl: './statistics.html',
})
export class Statistics {
  protected readonly directory = inject(Directory);
}

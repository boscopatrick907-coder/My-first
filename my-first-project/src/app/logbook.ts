import { Service, signal } from '@angular/core';

// Session 10 - Exercise 8: a service used by another service
@Service()
export class Logbook {
  readonly messages = signal<string[]>([]);

  record(message: string) {
    this.messages.update((list) => [...list, message]);
  }
}

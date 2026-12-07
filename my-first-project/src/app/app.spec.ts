import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Directory } from './directory';
import { appConfig } from './app.config';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: appConfig.providers, // en-CM locale, like the real app
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title, date and statistics', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Class directory');
    expect(text).toContain('Term starts: Monday, 5 October 2026');
    expect(text).toContain('Passed: 2');
    expect(text).toContain('Failed: 1');
    expect(text).toContain('Average: 13.67');
    expect(text).toContain('Pass rate: 67%');
    expect(text).toContain('XAF1,350,000');
    expect(text).toContain('Top student: Alan Turing (17/20)');
  });

  it('should filter by name and failed only', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.search.set('TUR');
    expect(app.filteredStudents().map((s) => s.name)).toEqual(['Alan Turing']);
    app.search.set('');
    app.failedOnly.set(true);
    expect(app.filteredStudents().map((s) => s.name)).toEqual(['Grace Hopper']);
  });

  it('should update both counters and the history after an addition', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const counters = () => Array.from(el.querySelectorAll('app-counter')).map((c) => c.textContent?.trim());
    expect(counters()).toEqual(['3 student(s)', '3 student(s)']);

    TestBed.inject(Directory).add('Katherine Johnson');
    await fixture.whenStable();
    expect(counters()).toEqual(['4 student(s)', '4 student(s)']);
    expect(el.textContent).toContain('Added: Katherine Johnson');
  });
});

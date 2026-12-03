import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title and statistics', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Class directory');
    expect(text).toContain('Passed: 2');
    expect(text).toContain('Failed: 1');
    expect(text).toContain('Average: 13.67');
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

  it('should add one point with addPoint() and reset()', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.addPoint(3);
    app.addPoint(3);
    expect(app.students().find((s) => s.id === 3)?.average).toBe(10.5);
    app.reset();
    expect(app.students().find((s) => s.id === 3)?.average).toBe(8.5);
  });
});

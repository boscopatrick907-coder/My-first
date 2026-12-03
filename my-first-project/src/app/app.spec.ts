import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title and class average', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Class directory');
    expect(compiled.textContent).toContain('13.67/20');
  });

  it('should add one point with addPoint()', () => {
    const app = TestBed.createComponent(App).componentInstance;
    app.addPoint(3);
    app.addPoint(3);
    expect(app.students().find((s) => s.id === 3)?.average).toBe(10.5);
  });
});

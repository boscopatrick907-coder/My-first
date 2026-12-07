import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Carte } from './carte';

describe('Carte', () => {
  let component: Carte;
  let fixture: ComponentFixture<Carte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Carte],
    }).compileComponents();

    fixture = TestBed.createComponent(Carte);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('student', { id: 1, name: 'Ada Lovelace', major: 'SE', average: 15.5 });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the honours label', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Good');
    expect(el.textContent).toContain('15.50');
    expect(el.textContent).toContain('ADA LOVE…');
    expect(el.textContent).toContain('(AL)');
  });

  it('should show Remove, −1 and +1 buttons', async () => {
    const buttons = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    expect(buttons.length).toBe(3);
  });
});

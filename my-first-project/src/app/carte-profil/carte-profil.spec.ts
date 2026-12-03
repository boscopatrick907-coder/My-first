import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarteProfil } from './carte-profil';

describe('CarteProfil', () => {
  let component: CarteProfil;
  let fixture: ComponentFixture<CarteProfil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarteProfil],
    }).compileComponents();

    fixture = TestBed.createComponent(CarteProfil);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

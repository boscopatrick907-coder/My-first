import { TestBed } from '@angular/core/testing';
import { Directory } from './directory';
import { Logbook } from './logbook';

describe('Directory', () => {
  let service: Directory;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(Directory);
  });

  it('should be created with the 3 students', () => {
    expect(service).toBeTruthy();
    expect(service.students().length).toBe(3);
    expect(service.classAverage()).toBeCloseTo(13.67, 2);
  });

  it('should add and remove, and record it in the logbook', () => {
    service.add('Katherine Johnson');
    expect(service.students().length).toBe(4);
    expect(service.passCount()).toBe(3);
    expect(service.passRate()).toBe(0.75);
    expect(service.totalFees()).toBe(1800000);

    service.remove(1);
    expect(service.students().map((s) => s.name)).not.toContain('Ada Lovelace');
    expect(TestBed.inject(Logbook).messages()).toEqual([
      'Added: Katherine Johnson',
      'Removed: Ada Lovelace',
    ]);
  });

  it('should keep an average between 0 and 20', () => {
    service.changeAverage(3, 1);
    service.changeAverage(3, 1);
    expect(service.students().find((s) => s.id === 3)?.average).toBe(10.5);
    expect(service.passCount()).toBe(3);
    service.changeAverage(2, 10);
    expect(service.students().find((s) => s.id === 2)?.average).toBe(20);
  });

  it('should give the top student, or null when cleared', () => {
    expect(service.top()?.name).toBe('Alan Turing');
    service.clear();
    expect(service.students().length).toBe(0);
    expect(service.top()).toBeNull();
    service.reset();
    expect(service.students().length).toBe(3);
  });

  it('should be the same instance everywhere (singleton)', () => {
    expect(TestBed.inject(Directory)).toBe(service);
  });
});

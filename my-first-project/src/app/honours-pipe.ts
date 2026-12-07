import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'honours',
})
export class HonoursPipe implements PipeTransform {
  transform(average: number): string {
    if (average >= 16) return 'Very good';
    if (average >= 14) return 'Good';
    if (average >= 12) return 'Fairly good';
    if (average >= 10) return 'Pass';
    return 'Fail';
  }
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(text: string, max = 10): string {
    return text.length <= max ? text : text.slice(0, max) + '…';
  }
}

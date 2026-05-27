// orderby.pipe.ts

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orderBy',
  standalone: true
})
export class OrderByPipe implements PipeTransform {
  transform(array: any[], field: string, direction: string = 'asc'): any[] {
    if (!Array.isArray(array)) {
      return array;
    }

    const compare = (a: any, b: any): number => {
      const aValue = this.getField(a, field);
      const bValue = this.getField(b, field);

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }

      return direction === 'asc' ? aValue - bValue : bValue - aValue;
    };

    return [...array].sort(compare);
  }

  private getField(item: any, field: string): any {
    const fields = field.split('.');

    return fields.reduce((obj, key) => (obj && obj[key] !== 'undefined' ? obj[key] : undefined), item);
  }
}


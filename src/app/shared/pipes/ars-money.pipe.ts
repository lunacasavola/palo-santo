import { Pipe, PipeTransform } from '@angular/core';

/** Formats numbers as Argentine-style currency for UI mock displays. */
@Pipe({
  name: 'arsMoney',
  standalone: false,
})
export class ArsMoneyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '$ —';
    }

    const formatted = new Intl.NumberFormat('es-AR', {
      maximumFractionDigits: 0,
    }).format(value);

    return `$ ${formatted}`;
  }
}

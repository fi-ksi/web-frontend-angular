import { Pipe, PipeTransform } from '@angular/core';
import {DatePipe} from '@angular/common';

@Pipe({
  name: 'ksiDate'
})
export class KsiDatePipe implements PipeTransform {

  transform(value: string | null | undefined, ...args: string[]): string | null {
    if (!value) {
      return null;
    }
    // The backend sends naive ISO strings (no timezone suffix) that are in UTC.
    // JS would parse those as local time, so mark them as UTC explicitly.
    const hasTimezone = /(Z|[+-]\d{2}:?\d{2})$/i.test(value);
    const valueDate = new Date(hasTimezone ? value : `${value}Z`);
    return new DatePipe('cs_CZ').transform(valueDate, ...args);
  }

}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'textFormat',
})
export class ProperCasePipe implements PipeTransform {

  transform(value: string, format: string): string {
    if (!value) return '';

    switch (format) {
      case 'proper':
        return this.toProperCase(value);

      case 'upper':
        return value.toUpperCase();

      case 'lower':
        return value.toLowerCase();

      case 'trim':
        return value.trim();

      default:
        return value;
    }
  }

  private toProperCase(value: string): string {
    const smallWords = ['and', 'or', 'of', 'in', 'the', 'a', 'an'];
    return value
      .toLowerCase()
      .split(/\s+/)
      .map(word => {
        if (smallWords.includes(word)) {
          return word;
        }
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(' ');
  }
}

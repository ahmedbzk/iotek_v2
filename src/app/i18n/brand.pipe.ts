import { Pipe, PipeTransform } from '@angular/core';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/**
 * Colors the "io" of the brand name like the logo: "İotek" (TR) / "Iotek" (EN).
 * Returns HTML, so bind it with [innerHTML]: <p [innerHTML]="text | brand"></p>
 */
@Pipe({ name: 'brand', standalone: true })
export class BrandPipe implements PipeTransform {
  transform(text: string | null | undefined): string {
    if (!text) return '';
    return text
      .replace(/[&<>"']/g, c => ESCAPES[c])
      .replace(/([İI]o)(tek)/g, '<span class="brand-io">$1</span>$2');
  }
}

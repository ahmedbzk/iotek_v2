import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n.service';
import { localizePath } from './paths';

/**
 * Turns a Turkish page path into the path for the active language:
 * `[routerLink]="'/iletisim' | localize"` → '/iletisim' or '/en/contact'.
 * Impure so links follow language changes; the lookup is a map read, so it is cheap.
 */
@Pipe({ name: 'localize', standalone: true, pure: false })
export class LocalizePipe implements PipeTransform {
  private i18n = inject(I18nService);

  transform(path: string | null | undefined): string | null {
    return path == null ? null : localizePath(path, this.i18n.lang());
  }
}

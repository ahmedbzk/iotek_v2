import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n.service';
import { localizePath } from './paths';

@Pipe({ name: 'localize', standalone: true, pure: false })
export class LocalizePipe implements PipeTransform {
  private i18n = inject(I18nService);

  transform(path: string | null | undefined): string | null {
    return path == null ? null : localizePath(path, this.i18n.lang());
  }
}

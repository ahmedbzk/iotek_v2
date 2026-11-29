import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { localized } from '../../i18n/i18n.service';
import { NOT_FOUND_I18N } from './not-found.i18n';
import { RESPONSE } from '../../seo/response.token';
import { LocalizePipe } from '../../i18n/localize.pipe';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [LocalizePipe, RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
  t = localized(NOT_FOUND_I18N);

  constructor() {
    // A real 404 status during SSR, otherwise search engines index unknown URLs as "soft 404" pages
    inject(RESPONSE, { optional: true })?.status(404);
  }
}

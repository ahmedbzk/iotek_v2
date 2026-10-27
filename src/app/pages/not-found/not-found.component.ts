import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { localized } from '../../i18n/i18n.service';
import { NOT_FOUND_I18N } from './not-found.i18n';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {
  t = localized(NOT_FOUND_I18N);
}

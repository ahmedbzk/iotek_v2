import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { localized } from '../../../i18n/i18n.service';
import { PAGE_BANNER_I18N } from './page-banner.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';

@Component({
  selector: 'app-page-banner',
  standalone: true,
  imports: [LocalizePipe, RouterLink],
  templateUrl: './page-banner.component.html',
  styleUrl: './page-banner.component.scss'
})
export class PageBannerComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  /** Background colour of the section right below the banner; the banner fades into it */
  @Input() fadeTo: string = '#ffffff';

  t = localized(PAGE_BANNER_I18N);
}

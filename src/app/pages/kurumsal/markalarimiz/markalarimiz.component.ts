import { BrandPipe } from '../../../i18n/brand.pipe';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBannerComponent } from '../../../components/layout/page-banner/page-banner.component';
import { localized } from '../../../i18n/i18n.service';
import { MARKALARIMIZ_I18N } from './markalarimiz.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';

@Component({
  selector: 'app-markalarimiz',
  standalone: true,
  imports: [LocalizePipe, RouterLink, PageBannerComponent, BrandPipe],
  templateUrl: './markalarimiz.component.html',
  styleUrl: './markalarimiz.component.scss'
})
export class MarkalarimizComponent {
  t = localized(MARKALARIMIZ_I18N);
}

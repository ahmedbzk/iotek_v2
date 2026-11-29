import { BrandPipe } from '../../../i18n/brand.pipe';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBannerComponent } from '../../../components/layout/page-banner/page-banner.component';
import { localized } from '../../../i18n/i18n.service';
import { HAKKIMIZDA_I18N } from './hakkimizda.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';

@Component({
  selector: 'app-hakkimizda',
  standalone: true,
  imports: [LocalizePipe, RouterLink, PageBannerComponent, BrandPipe],
  templateUrl: './hakkimizda.component.html',
  styleUrl: './hakkimizda.component.scss'
})
export class HakkimizdaComponent {
  t = localized(HAKKIMIZDA_I18N);
}

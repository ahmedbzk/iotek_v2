import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageBannerComponent } from '../../../components/layout/page-banner/page-banner.component';
import { localized } from '../../../i18n/i18n.service';
import { HAKKIMIZDA_I18N } from './hakkimizda.i18n';

@Component({
  selector: 'app-hakkimizda',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBannerComponent],
  templateUrl: './hakkimizda.component.html',
  styleUrl: './hakkimizda.component.scss'
})
export class HakkimizdaComponent {
  t = localized(HAKKIMIZDA_I18N);
}

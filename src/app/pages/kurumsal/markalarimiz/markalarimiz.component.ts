import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PageBannerComponent } from '../../../components/layout/page-banner/page-banner.component';
import { localized } from '../../../i18n/i18n.service';
import { MARKALARIMIZ_I18N } from './markalarimiz.i18n';

@Component({
  selector: 'app-markalarimiz',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBannerComponent],
  templateUrl: './markalarimiz.component.html',
  styleUrl: './markalarimiz.component.scss'
})
export class MarkalarimizComponent {
  t = localized(MARKALARIMIZ_I18N);
}

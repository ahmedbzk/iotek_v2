import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PageBannerComponent } from '../../components/layout/page-banner/page-banner.component';
import { localized } from '../../i18n/i18n.service';
import { SURECLERIMIZ_I18N } from './sureclerimiz.i18n';
import { LocalizePipe } from '../../i18n/localize.pipe';

@Component({
  selector: 'app-sureclerimiz',
  standalone: true,
  imports: [LocalizePipe, RouterLink, PageBannerComponent],
  templateUrl: './sureclerimiz.component.html',
  styleUrl: './sureclerimiz.component.scss'
})
export class SureclerimizComponent implements OnInit {
  t = localized(SURECLERIMIZ_I18N);

  private platformId = inject(PLATFORM_ID);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.fragment.subscribe(frag => {
      if (frag && isPlatformBrowser(this.platformId)) {
        setTimeout(() => {
          const el = document.getElementById(frag);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }
}

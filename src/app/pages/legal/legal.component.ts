import { BrandPipe } from '../../i18n/brand.pipe';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { PageBannerComponent } from '../../components/layout/page-banner/page-banner.component';
import { localized } from '../../i18n/i18n.service';
import { LEGAL_I18N } from './legal.i18n';

type LegalDocId = 'privacy' | 'terms';

/** Renders the privacy policy or terms of use, selected by the route's `data.doc`. */
@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [PageBannerComponent, BrandPipe],
  templateUrl: './legal.component.html',
  styleUrl: './legal.component.scss'
})
export class LegalComponent {
  private route = inject(ActivatedRoute);

  t = localized(LEGAL_I18N);
  private docId = toSignal(
    this.route.data.pipe(map(data => data['doc'] as LegalDocId)),
    { initialValue: 'privacy' as LegalDocId }
  );

  doc = computed(() => this.t().docs[this.docId()]);
}

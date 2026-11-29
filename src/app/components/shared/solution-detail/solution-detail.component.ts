import { BrandPipe } from '../../../i18n/brand.pipe';
import { Component, Input, OnChanges, SimpleChanges, computed, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SolutionDetail, SOLUTIONS_DATA } from '../../../data/solutions.data';
import { I18nService, localized } from '../../../i18n/i18n.service';
import { SOLUTION_DETAIL_I18N } from './solution-detail.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../../pages/urunlerimiz/urunlerimiz.data';
import { URUNLERIMIZ_I18N } from '../../../pages/urunlerimiz/urunlerimiz.i18n';

const DEFAULT_SLUG = 'kamera-sistemleri';

@Component({
  selector: 'app-solution-detail',
  standalone: true,
  imports: [LocalizePipe, RouterLink, BrandPipe],
  templateUrl: './solution-detail.component.html',
  styleUrl: './solution-detail.component.scss'
})
export class SolutionDetailComponent implements OnChanges {
  @Input({ required: true }) slug!: string;

  private platformId = inject(PLATFORM_ID);
  private i18n = inject(I18nService);
  private currentSlug = signal<string>(DEFAULT_SLUG);

  t = localized(SOLUTION_DETAIL_I18N);

  private data = computed(() => SOLUTIONS_DATA[this.i18n.lang()]);

  solution = computed<SolutionDetail>(() => {
    const data = this.data();
    return data[this.currentSlug()] ?? data[DEFAULT_SLUG];
  });

  private productText = localized(URUNLERIMIZ_I18N);

  /** Catalog products of this page's product group (sound → Beeses, mining → our equipment) */
  products = computed(() => {
    const group = this.solution().productGroup;
    if (!group) return [];
    const t = this.productText();
    const categories = PRODUCT_CATEGORIES.filter(c => c.group === group).map(c => c.id);
    return PRODUCTS.filter(p => categories.includes(p.category)).map(p => ({
      ...p,
      name: t.products[p.id]?.name ?? p.name,
      desc: t.products[p.id]?.desc ?? '',
      series: t.categories[p.category].name
    }));
  });

  viewOnBeeses = computed(() => this.productText().viewOnBeeses);
  datasheetLabel = computed(() => this.productText().datasheet);
  requestQuote = computed(() => this.productText().requestQuote);

  otherSolutions = computed<SolutionDetail[]>(() =>
    Object.values(this.data()).filter(s => s.slug !== this.currentSlug())
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['slug']) {
      this.currentSlug.set(this.slug);
      this.scrollToTop();
    }
  }

  private scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }

  scrollToSection(id: string): void {
    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}

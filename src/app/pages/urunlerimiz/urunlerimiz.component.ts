import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { PageBannerComponent } from '../../components/layout/page-banner/page-banner.component';
import { localized } from '../../i18n/i18n.service';
import { URUNLERIMIZ_I18N } from './urunlerimiz.i18n';
import { BEESES_URL, PRODUCTS, PRODUCT_CATEGORIES, ProductCategoryId } from './urunlerimiz.data';

type Filter = ProductCategoryId | 'all';

@Component({
  selector: 'app-urunlerimiz',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBannerComponent],
  templateUrl: './urunlerimiz.component.html',
  styleUrl: './urunlerimiz.component.scss'
})
export class UrunlerimizComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);

  t = localized(URUNLERIMIZ_I18N);
  beesesUrl = BEESES_URL;

  activeFilter = signal<Filter>('all');

  categories = computed(() =>
    PRODUCT_CATEGORIES.map(cat => ({
      ...cat,
      name: this.t().categories[cat.id].name,
      count: PRODUCTS.filter(p => p.category === cat.id).length
    }))
  );

  products = computed(() => {
    const filter = this.activeFilter();
    const t = this.t();
    return PRODUCTS
      .filter(p => filter === 'all' || p.category === filter)
      .map(p => ({
        ...p,
        name: t.products[p.id]?.name ?? p.name,
        desc: t.products[p.id]?.desc ?? '',
        group: t.categories[p.category].group
      }));
  });

  activeTitle = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? this.t().allProducts : this.t().categories[filter].name;
  });

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.fragment.subscribe(frag => {
      if (frag && PRODUCT_CATEGORIES.some(c => c.id === frag)) {
        this.activeFilter.set(frag as ProductCategoryId);
        if (!isPlatformBrowser(this.platformId)) return;
        setTimeout(() => {
          const el = document.getElementById('products-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }

  setActive(filter: Filter) {
    this.activeFilter.set(filter);
  }
}

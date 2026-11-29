import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { PageBannerComponent } from '../../components/layout/page-banner/page-banner.component';
import { localized } from '../../i18n/i18n.service';
import { URUNLERIMIZ_I18N } from './urunlerimiz.i18n';
import { BEESES_URL, PRODUCTS, PRODUCT_CATEGORIES, PRODUCT_GROUPS, ProductCategoryId, ProductGroupId } from './urunlerimiz.data';
import { LocalizePipe } from '../../i18n/localize.pipe';

type Filter = ProductCategoryId | ProductGroupId | 'all';

const isGroup = (f: string): f is ProductGroupId => PRODUCT_GROUPS.some(g => g.id === f);
const isCategory = (f: string): f is ProductCategoryId => PRODUCT_CATEGORIES.some(c => c.id === f);
const groupOf = (f: Filter): ProductGroupId | null =>
  f === 'all' ? null : isGroup(f) ? f : PRODUCT_CATEGORIES.find(c => c.id === f)!.group;

@Component({
  selector: 'app-urunlerimiz',
  standalone: true,
  imports: [LocalizePipe, RouterLink, PageBannerComponent],
  templateUrl: './urunlerimiz.component.html',
  styleUrl: './urunlerimiz.component.scss'
})
export class UrunlerimizComponent implements OnInit {
  private platformId = inject(PLATFORM_ID);

  t = localized(URUNLERIMIZ_I18N);
  beesesUrl = BEESES_URL;

  activeFilter = signal<Filter>('all');
  /** Groups whose sub-list is expanded in the sidebar */
  openGroups = signal<ReadonlySet<ProductGroupId>>(new Set());

  groups = computed(() => {
    const t = this.t();
    return PRODUCT_GROUPS.map(group => {
      const categories = PRODUCT_CATEGORIES.filter(c => c.group === group.id).map(cat => ({
        ...cat,
        name: t.categories[cat.id].name,
        count: PRODUCTS.filter(p => p.category === cat.id).length
      }));
      return {
        ...group,
        name: t.groups[group.id],
        categories,
        count: categories.reduce((n, c) => n + c.count, 0)
      };
    });
  });

  products = computed(() => {
    const filter = this.activeFilter();
    const t = this.t();
    return PRODUCTS
      .filter(p => filter === 'all' || p.category === filter || PRODUCT_CATEGORIES.find(c => c.id === p.category)!.group === filter)
      .map(p => ({
        ...p,
        name: t.products[p.id]?.name ?? p.name,
        desc: t.products[p.id]?.desc ?? '',
        group: t.categories[p.category].group
      }));
  });

  activeTitle = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return this.t().allProducts;
    return isGroup(filter) ? this.t().groups[filter] : this.t().categories[filter].name;
  });

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.fragment.subscribe(frag => {
      if (frag && (isCategory(frag) || isGroup(frag))) {
        this.setActive(frag);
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
    const group = groupOf(filter);
    if (group && !this.openGroups().has(group)) this.openGroups.update(s => new Set(s).add(group));
  }

  isGroupActive(group: ProductGroupId): boolean {
    return groupOf(this.activeFilter()) === group;
  }

  /** Clicking a group shows all its products and opens its sub-list; clicking it again closes the list */
  onGroupClick(group: ProductGroupId) {
    if (this.activeFilter() === group && this.openGroups().has(group)) {
      this.toggleGroup(group);
      return;
    }
    this.setActive(group);
  }

  toggleGroup(group: ProductGroupId) {
    this.openGroups.update(s => {
      const next = new Set(s);
      next.has(group) ? next.delete(group) : next.add(group);
      return next;
    });
  }
}

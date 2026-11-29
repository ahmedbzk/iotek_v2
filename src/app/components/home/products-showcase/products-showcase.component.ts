import { Component, ElementRef, HostListener, ViewChild, afterNextRender, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { localized } from '../../../i18n/i18n.service';
import { URUNLERIMIZ_I18N } from '../../../pages/urunlerimiz/urunlerimiz.i18n';
import { BEESES_URL, PRODUCTS, PRODUCT_CATEGORIES, ProductCategoryId } from '../../../pages/urunlerimiz/urunlerimiz.data';
import { PRODUCTS_SHOWCASE_I18N } from './products-showcase.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';

type Filter = ProductCategoryId | 'all';

/** Home page product carousel; product data and texts are shared with the Ürünlerimiz page. */
@Component({
  selector: 'app-products-showcase',
  standalone: true,
  imports: [LocalizePipe, RouterLink],
  templateUrl: './products-showcase.component.html',
  styleUrl: './products-showcase.component.scss'
})
export class ProductsShowcaseComponent {
  @ViewChild('track') private track?: ElementRef<HTMLElement>;

  t = localized(PRODUCTS_SHOWCASE_I18N);
  catalog = localized(URUNLERIMIZ_I18N);
  beesesUrl = BEESES_URL;

  activeFilter = signal<Filter>('all');
  atStart = signal(true);
  atEnd = signal(false);

  filters = computed(() => [
    { id: 'all' as Filter, label: this.t().all },
    ...PRODUCT_CATEGORIES.map(cat => ({ id: cat.id as Filter, label: this.catalog().categories[cat.id].name }))
  ]);

  products = computed(() => {
    const filter = this.activeFilter();
    const catalog = this.catalog();
    return PRODUCTS
      .filter(p => filter === 'all' || p.category === filter)
      .map(p => ({
        ...p,
        name: catalog.products[p.id]?.name ?? p.name,
        desc: catalog.products[p.id]?.desc ?? '',
        group: catalog.categories[p.category].group,
        brand: PRODUCT_CATEGORIES.find(c => c.id === p.category)?.brand
      }));
  });

  constructor() {
    // Arrow state depends on the rendered width, so it can only be measured in the browser
    afterNextRender(() => this.updateEdges());
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateEdges();
  }

  setFilter(filter: Filter): void {
    this.activeFilter.set(filter);
    // Filtered list is rendered on the next tick; reset scroll and arrow state then
    setTimeout(() => {
      this.track?.nativeElement.scrollTo({ left: 0 });
      this.updateEdges();
    });
  }

  scroll(direction: 1 | -1): void {
    const el = this.track?.nativeElement;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.product-card');
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  updateEdges(): void {
    const el = this.track?.nativeElement;
    if (!el) return;
    this.atStart.set(el.scrollLeft <= 4);
    this.atEnd.set(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }
}

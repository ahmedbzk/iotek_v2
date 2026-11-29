import { BrandPipe } from '../../i18n/brand.pipe';
import { Component, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ContactFormComponent } from '../../components/shared/contact-form/contact-form.component';
import { ProductsShowcaseComponent } from '../../components/home/products-showcase/products-showcase.component';
import { localized } from '../../i18n/i18n.service';
import { HOME_I18N } from './home.i18n';
import { LocalizePipe } from '../../i18n/localize.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [LocalizePipe, RouterLink, BrandPipe, ContactFormComponent, ProductsShowcaseComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  t = localized(HOME_I18N);

  currentSlide = 0;
  private autoplayInterval: any;

  // Service slider (Center-mode)
  activeServiceIndex = 0;
  private serviceAutoplayInterval: any;

  startServiceAutoplay() {
    this.serviceAutoplayInterval = setInterval(() => {
      this.nextServiceSlide();
    }, 4000); // 4 seconds
  }

  stopServiceAutoplay() {
    if (this.serviceAutoplayInterval) clearInterval(this.serviceAutoplayInterval);
  }

  prevServiceSlide() {
    this.stopServiceAutoplay();
    const count = this.t().services.length;
    this.activeServiceIndex = (this.activeServiceIndex - 1 + count) % count;
    this.startServiceAutoplay();
  }

  nextServiceSlide() {
    this.stopServiceAutoplay();
    this.activeServiceIndex = (this.activeServiceIndex + 1) % this.t().services.length;
    this.startServiceAutoplay();
  }

  /** First click centers a card; clicking the centered card opens its page */
  onServiceClick(i: number, event: MouseEvent) {
    if (this.activeServiceIndex !== i) {
      event.preventDefault();
      this.goToServiceSlide(i);
      return;
    }
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const href = (event.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (href) this.router.navigateByUrl(href);
  }

  goToServiceSlide(i: number) {
    this.stopServiceAutoplay();
    this.activeServiceIndex = i;
    this.startServiceAutoplay();
  }


  ngOnInit() {
    // Autoplay timers would keep SSR from ever stabilizing, so start them only in the browser
    if (!isPlatformBrowser(this.platformId)) return;
    this.startAutoplay();
    this.startServiceAutoplay();
  }
  ngOnDestroy() {
    this.stopAutoplay();
    this.stopServiceAutoplay();
  }

  startAutoplay() {
    this.autoplayInterval = setInterval(() => this.nextSlide(), 8000);
  }

  stopAutoplay() {
    if (this.autoplayInterval) clearInterval(this.autoplayInterval);
  }

  goToSlide(index: number) {
    this.stopAutoplay();
    this.currentSlide = index;
    this.startAutoplay();
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.t().slides.length;
  }

  prevSlide() {
    this.stopAutoplay();
    const count = this.t().slides.length;
    this.currentSlide = (this.currentSlide - 1 + count) % count;
    this.startAutoplay();
  }
}

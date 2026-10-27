import { Component, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContactFormComponent } from '../../components/shared/contact-form/contact-form.component';
import { ProductsShowcaseComponent } from '../../components/home/products-showcase/products-showcase.component';
import { localized } from '../../i18n/i18n.service';
import { HOME_I18N } from './home.i18n';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ContactFormComponent, ProductsShowcaseComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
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

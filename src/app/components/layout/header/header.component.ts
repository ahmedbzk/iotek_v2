import { Component, ElementRef, HostListener, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { IsActiveMatchOptions, NavigationEnd, Router, RouterModule } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { I18nService, LANGS, Lang, localized } from '../../../i18n/i18n.service';
import { HEADER_I18N, NavItem } from './header.i18n';
import { CONTACT } from '../../../config/contact.config';

const MOBILE_BREAKPOINT = 991;

const EXACT_PATH: IsActiveMatchOptions = { paths: 'exact', fragment: 'ignored', queryParams: 'ignored', matrixParams: 'ignored' };
const EXACT_PATH_AND_FRAGMENT: IsActiveMatchOptions = { ...EXACT_PATH, fragment: 'exact' };

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @ViewChild('hamburger') private hamburger?: ElementRef<HTMLButtonElement>;
  @ViewChild('mobileClose') private mobileClose?: ElementRef<HTMLButtonElement>;

  i18n = inject(I18nService);
  private router = inject(Router);
  private document = inject(DOCUMENT);
  private platformId = inject(PLATFORM_ID);

  t = localized(HEADER_I18N);
  contact = CONTACT;
  langs = LANGS;

  isScrolled = false;
  isMobileMenuOpen = false;
  activeDropdown: string | null = null;

  constructor() {
    // Close the drawer on any navigation, including browser back/forward
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => this.closeMobileMenu(false));
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  @HostListener('window:resize')
  onResize() {
    if (this.isMobileMenuOpen && window.innerWidth > MOBILE_BREAKPOINT) this.closeMobileMenu(false);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isMobileMenuOpen) this.closeMobileMenu();
  }

  /** True when the current page is one of the group's children (for highlighting the group) */
  isGroupActive(item: NavItem): boolean {
    const path = this.router.url.split(/[?#]/)[0];
    return !!item.children?.some(child => child.route === path);
  }

  /** Links into page sections (e.g. /urunlerimiz#sql) are only active when the fragment matches too */
  activeOptions(item: NavItem): IsActiveMatchOptions {
    return item.fragment ? EXACT_PATH_AND_FRAGMENT : EXACT_PATH;
  }

  setLang(lang: Lang) {
    this.i18n.setLang(lang);
    this.activeDropdown = null;
  }

  toggleMobileMenu() {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
      return;
    }
    this.isMobileMenuOpen = true;
    // Open the group containing the current page so it is visible right away
    this.activeDropdown = this.t().nav.find(item => this.isGroupActive(item))?.label ?? null;
    this.lockScroll(true);
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.mobileClose?.nativeElement.focus(), 50);
    }
  }

  toggleDropdown(label: string) {
    this.activeDropdown = this.activeDropdown === label ? null : label;
  }

  closeMobileMenu(restoreFocus = true) {
    const wasOpen = this.isMobileMenuOpen;
    this.isMobileMenuOpen = false;
    this.activeDropdown = null;
    this.lockScroll(false);
    if (wasOpen && restoreFocus) this.hamburger?.nativeElement.focus();
  }

  private lockScroll(lock: boolean) {
    if (!isPlatformBrowser(this.platformId)) return;
    this.document.body.style.overflow = lock ? 'hidden' : '';
  }
}

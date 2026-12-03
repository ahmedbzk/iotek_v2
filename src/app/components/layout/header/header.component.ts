import { Component, ElementRef, HostListener, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser, UpperCasePipe } from '@angular/common';
import { IsActiveMatchOptions, NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs/operators';
import { I18nService, LANGS, Lang, localized } from '../../../i18n/i18n.service';
import { localizePath } from '../../../i18n/paths';
import { HEADER_I18N, NavItem } from './header.i18n';
import { CONTACT } from '../../../config/contact.config';
import { LocalizePipe } from '../../../i18n/localize.pipe';

const MOBILE_BREAKPOINT = 991;

const EXACT_PATH: IsActiveMatchOptions = { paths: 'exact', fragment: 'ignored', queryParams: 'ignored', matrixParams: 'ignored' };
const EXACT_PATH_AND_FRAGMENT: IsActiveMatchOptions = { ...EXACT_PATH, fragment: 'exact' };

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LocalizePipe, UpperCasePipe, RouterLink, RouterLinkActive],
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
  /** Home page: the bar is transparent over the dark hero until the page is scrolled */
  isHome = false;
  isMobileMenuOpen = false;
  activeDropdown: string | null = null;
  /** Open nested group inside a dropdown (e.g. Ürünlerimiz › Ses Sistemleri) */
  activeSubmenu: string | null = null;

  constructor() {
    // Close the drawer on any navigation, including browser back/forward
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => {
        this.closeMobileMenu(false);
        const path = this.router.url.split(/[?#]/)[0];
        this.isHome = path === '/' || path === localizePath('/', 'en');
        if (isPlatformBrowser(this.platformId)) this.onWindowScroll();
      });
  }

  /** Transparent bar with light logo/links, shown only at the top of the home page */
  get onHero(): boolean {
    return this.isHome && !this.isScrolled && !this.isMobileMenuOpen;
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

  /** True when the current page is one of the group's children (for highlighting the group).
   *  Nested groups whose children all share one page match on the #fragment too. */
  isGroupActive(item: NavItem): boolean {
    const [path, frag] = this.router.url.split('#');
    const cleanPath = path.split('?')[0];
    const lang = this.i18n.lang();
    return !!item.children?.some(child => {
      if (child.children?.length) {
        // top-level groups (no fragment) light up anywhere on the page; nested groups need their own section
        return item.fragment ? this.isBranchActive(child) : !!child.route && localizePath(child.route, lang) === cleanPath;
      }
      return !!child.route && localizePath(child.route, lang) === cleanPath && (!item.fragment || child.fragment === frag);
    });
  }

  /** Nested group is active when its own section or one of its children is shown */
  isBranchActive(item: NavItem): boolean {
    const [path, frag] = this.router.url.split('#');
    const own = !!item.route && localizePath(item.route, this.i18n.lang()) === path.split('?')[0] && item.fragment === frag;
    return own || this.isGroupActive(item);
  }

  /** Links into page sections (e.g. /urunlerimiz#sql) are only active when the fragment matches too */
  activeOptions(item: NavItem): IsActiveMatchOptions {
    return item.fragment ? EXACT_PATH_AND_FRAGMENT : EXACT_PATH;
  }

  /** Switching language = opening the same page's URL in the other language (keeps the #section) */
  setLang(lang: Lang) {
    this.activeDropdown = null;
    if (lang === this.i18n.lang()) return;
    const tree = this.router.parseUrl(this.router.url);
    this.router.navigate([localizePath(this.router.url, lang)], {
      queryParams: tree.queryParams,
      fragment: tree.fragment ?? undefined
    });
  }

  toggleMobileMenu() {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
      return;
    }
    this.isMobileMenuOpen = true;
    // Open the group containing the current page so it is visible right away
    const group = this.t().nav.find(item => this.isGroupActive(item));
    this.activeDropdown = group?.label ?? null;
    this.activeSubmenu = group?.children?.find(c => c.children && this.isBranchActive(c))?.label ?? null;
    this.lockScroll(true);
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.mobileClose?.nativeElement.focus(), 50);
    }
  }

  toggleDropdown(label: string) {
    this.activeDropdown = this.activeDropdown === label ? null : label;
    this.activeSubmenu = null;
  }

  toggleSubmenu(label: string) {
    this.activeSubmenu = this.activeSubmenu === label ? null : label;
  }

  closeMobileMenu(restoreFocus = true) {
    const wasOpen = this.isMobileMenuOpen;
    this.isMobileMenuOpen = false;
    this.activeDropdown = null;
    this.activeSubmenu = null;
    this.lockScroll(false);
    if (wasOpen && restoreFocus) this.hamburger?.nativeElement.focus();
  }

  private lockScroll(lock: boolean) {
    if (!isPlatformBrowser(this.platformId)) return;
    this.document.body.style.overflow = lock ? 'hidden' : '';
  }
}

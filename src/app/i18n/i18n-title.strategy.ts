import { Injectable, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18nService } from './i18n.service';

export const SITE_URL = 'https://iotek.com.tr';
const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;
const OG_LOCALES = { tr: 'tr_TR', en: 'en_US' } as const;

/**
 * Sets the page title and SEO meta tags for the active route and language.
 * Routes provide `title` / `data.description` (Turkish) and `data.titleEn` / `data.descriptionEn` (English).
 * Everything is re-applied whenever the language changes.
 */
@Injectable({ providedIn: 'root' })
export class I18nTitleStrategy extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);
  private i18n = inject(I18nService);
  private lastSnapshot?: RouterStateSnapshot;

  constructor() {
    super();
    effect(() => {
      this.i18n.lang();
      if (this.lastSnapshot) this.updateTitle(this.lastSnapshot);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.lastSnapshot = snapshot;
    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const lang = this.i18n.lang();
    const en = lang === 'en';
    const data = route.data;
    const title = (en && data['titleEn']) || this.buildTitle(snapshot) || '';
    const description = (en && data['descriptionEn']) || data['description'] || '';
    const isNotFound = route.routeConfig?.path === '**';
    const path = snapshot.url.split(/[?#]/)[0].replace(/\/$/, '');
    const url = SITE_URL + (path || '/');

    this.title.setTitle(title);
    this.setName('description', description);
    this.setName('robots', isNotFound ? 'noindex, follow' : 'index, follow');
    this.setProperty('og:title', title);
    this.setProperty('og:description', description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', OG_IMAGE);
    this.setProperty('og:locale', OG_LOCALES[lang]);
    this.setProperty('og:locale:alternate', OG_LOCALES[en ? 'tr' : 'en']);
    this.setName('twitter:title', title);
    this.setName('twitter:description', description);
    this.setName('twitter:image', OG_IMAGE);
    this.setCanonical(isNotFound ? null : url);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private setCanonical(href: string | null): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}

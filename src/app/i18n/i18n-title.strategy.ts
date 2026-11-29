import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18nService, LANGS, Lang } from './i18n.service';
import { localizePath } from './paths';

export const SITE_URL = 'https://iotek.com.tr';
const OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;
const OG_LOCALES = { tr: 'tr_TR', en: 'en_US' } as const;

/**
 * Sets the page title and SEO meta tags for the active route and language.
 * Routes provide `title` / `data.description` (Turkish) and `data.titleEn` / `data.descriptionEn` (English).
 * The language comes from the URL (I18nService), which is already updated when this runs.
 */
@Injectable({ providedIn: 'root' })
export class I18nTitleStrategy extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  private document = inject(DOCUMENT);
  private i18n = inject(I18nService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route: ActivatedRouteSnapshot = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const lang = this.i18n.lang();
    const en = lang === 'en';
    const data = route.data;
    const title = (en && data['titleEn']) || this.buildTitle(snapshot) || '';
    const description = (en && data['descriptionEn']) || data['description'] || '';
    const isNotFound = !!data['notFound'];
    const urlFor = (l: Lang) => {
      const path = localizePath(snapshot.url, l);
      return SITE_URL + (path === '/' ? '/' : path);
    };
    const url = urlFor(lang);

    this.title.setTitle(title);
    this.setName('description', description);
    this.setName('robots', isNotFound ? 'noindex, follow' : 'index, follow');
    this.setProperty('og:title', title);
    this.setProperty('og:description', description);
    this.setProperty('og:url', url);
    this.setProperty('og:image', OG_IMAGE);
    this.setProperty('og:image:alt', en ? 'Iotek Technology' : 'İotek Teknoloji');
    this.setProperty('og:site_name', en ? 'Iotek Technology' : 'İotek Teknoloji');
    this.setProperty('og:locale', OG_LOCALES[lang]);
    this.setProperty('og:locale:alternate', OG_LOCALES[en ? 'tr' : 'en']);
    this.setName('twitter:title', title);
    this.setName('apple-mobile-web-app-title', en ? 'Iotek' : 'İotek');
    this.setName('twitter:description', description);
    this.setName('twitter:image', OG_IMAGE);
    this.setLink('canonical', null, isNotFound ? null : url);

    // hreflang: tells search engines the Turkish and English URLs are the same page in two languages
    for (const l of LANGS) this.setLink('alternate', l, isNotFound ? null : urlFor(l));
    this.setLink('alternate', 'x-default', isNotFound ? null : urlFor('tr'));

    // Breadcrumb structured data (Home › Page) so Google can show the page path in results
    const isHome = localizePath(snapshot.url, 'tr') === '/';
    this.setJsonLd('ld-breadcrumb', isNotFound || isHome ? null : {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'Ana Sayfa', item: SITE_URL + (en ? '/en' : '/') },
        { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: url }
      ]
    });
  }

  /** Creates, updates or (with null data) removes a JSON-LD <script id="…"> in <head> */
  private setJsonLd(id: string, data: object | null): void {
    let script = this.document.getElementById(id);
    if (!data) {
      script?.remove();
      return;
    }
    if (!script) {
      script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.id = id;
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  private setName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private setProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  /** Creates, updates or (with a null href) removes a <link rel="…" [hreflang="…"]> in <head> */
  private setLink(rel: string, hreflang: string | null, href: string | null): void {
    const selector = `link[rel="${rel}"]` + (hreflang ? `[hreflang="${hreflang}"]` : '');
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}

import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { DOCUMENT, PlatformLocation } from '@angular/common';
import { langFromUrl } from './paths';

export type Lang = 'tr' | 'en';

export const LANGS: Lang[] = ['tr', 'en'];

/**
 * The active language comes from the URL (/en/... is English, everything else Turkish),
 * so the server renders each page in its own language and search engines can index both.
 * AppComponent keeps it in sync on navigation; switching language means navigating to the other URL.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private document = inject(DOCUMENT);

  // Read from the URL right away so the first render (server and hydration) is already in the right language
  private readonly current = signal<Lang>(langFromUrl(inject(PlatformLocation).pathname));
  readonly lang = this.current.asReadonly();

  constructor() {
    this.document.documentElement.lang = this.current();
  }

  setLang(lang: Lang): void {
    if (lang === this.current()) return;
    this.current.set(lang);
    this.document.documentElement.lang = lang;
  }
}

/**
 * Returns a signal holding the dictionary for the active language.
 * Must be called in an injection context (e.g. a component field initializer).
 */
export function localized<T>(content: Record<Lang, T>): Signal<T> {
  const i18n = inject(I18nService);
  return computed(() => content[i18n.lang()]);
}

import { Injectable, PLATFORM_ID, Signal, computed, inject, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type Lang = 'tr' | 'en';

export const LANGS: Lang[] = ['tr', 'en'];

const STORAGE_KEY = 'iotek-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);

  // The server always renders Turkish; the browser switches to the saved language after hydration
  private readonly current = signal<Lang>('tr');
  readonly lang = this.current.asReadonly();

  restoreSavedLang(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (saved === 'tr' || saved === 'en') this.setLang(saved);
  }

  setLang(lang: Lang): void {
    this.current.set(lang);
    this.document.documentElement.lang = lang;
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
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

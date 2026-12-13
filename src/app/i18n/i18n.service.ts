import { Injectable, Signal, computed, inject, signal } from '@angular/core';
import { DOCUMENT, PlatformLocation } from '@angular/common';
import { langFromUrl } from './paths';

export type Lang = 'tr' | 'en';

export const LANGS: Lang[] = ['tr', 'en'];

@Injectable({ providedIn: 'root' })
export class I18nService {
  private document = inject(DOCUMENT);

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

export function localized<T>(content: Record<Lang, T>): Signal<T> {
  const i18n = inject(I18nService);
  return computed(() => content[i18n.lang()]);
}

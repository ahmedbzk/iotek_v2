import { Component, Input, OnChanges, SimpleChanges, computed, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SolutionDetail, SOLUTIONS_DATA } from '../../../data/solutions.data';
import { I18nService, localized } from '../../../i18n/i18n.service';
import { SOLUTION_DETAIL_I18N } from './solution-detail.i18n';

const DEFAULT_SLUG = 'kamera-sistemleri';

@Component({
  selector: 'app-solution-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './solution-detail.component.html',
  styleUrl: './solution-detail.component.scss'
})
export class SolutionDetailComponent implements OnChanges {
  @Input({ required: true }) slug!: string;

  private platformId = inject(PLATFORM_ID);
  private i18n = inject(I18nService);
  private currentSlug = signal<string>(DEFAULT_SLUG);

  t = localized(SOLUTION_DETAIL_I18N);

  private data = computed(() => SOLUTIONS_DATA[this.i18n.lang()]);

  solution = computed<SolutionDetail>(() => {
    const data = this.data();
    return data[this.currentSlug()] ?? data[DEFAULT_SLUG];
  });

  otherSolutions = computed<SolutionDetail[]>(() =>
    Object.values(this.data()).filter(s => s.slug !== this.currentSlug())
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['slug']) {
      this.currentSlug.set(this.slug);
      this.scrollToTop();
    }
  }

  private scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }

  scrollToSection(id: string): void {
    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}

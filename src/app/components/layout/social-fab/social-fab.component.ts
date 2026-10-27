import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { localized } from '../../../i18n/i18n.service';
import { CONTACT, whatsappUrl } from '../../../config/contact.config';
import { SOCIAL_FAB_I18N } from './social-fab.i18n';

type Channel = 'whatsapp' | 'phone' | 'email' | 'instagram' | 'linkedin' | 'youtube';

interface FabLink {
  id: Channel;
  href: string;
  external: boolean;
}

/** Floating contact button (bottom right). Opens on hover on desktop and on tap/keyboard everywhere. */
@Component({
  selector: 'app-social-fab',
  standalone: true,
  templateUrl: './social-fab.component.html',
  styleUrl: './social-fab.component.scss'
})
export class SocialFabComponent {
  private host = inject(ElementRef<HTMLElement>);

  t = localized(SOCIAL_FAB_I18N);
  open = signal(false);

  links = computed<FabLink[]>(() => {
    const links: FabLink[] = [];
    if (CONTACT.whatsapp) links.push({ id: 'whatsapp', href: whatsappUrl(CONTACT.whatsapp), external: true });
    links.push(
      { id: 'phone', href: CONTACT.phone.href, external: false },
      { id: 'email', href: `mailto:${CONTACT.email}`, external: false },
      { id: 'instagram', href: CONTACT.social.instagram, external: true },
      { id: 'linkedin', href: CONTACT.social.linkedin, external: true },
      { id: 'youtube', href: CONTACT.social.youtube, external: true }
    );
    return links;
  });

  toggle(): void {
    this.open.update(v => !v);
  }

  // Hover handlers only react to a real mouse; touch taps fire them too and would fight the click toggle
  onPointerEnter(event: PointerEvent): void {
    if (event.pointerType === 'mouse') this.open.set(true);
  }

  onPointerLeave(event: PointerEvent): void {
    if (event.pointerType === 'mouse') this.open.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.open.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.open() && !(this.host.nativeElement as HTMLElement).contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}

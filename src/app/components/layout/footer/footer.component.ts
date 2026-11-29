import { BrandPipe } from '../../../i18n/brand.pipe';
import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { localized } from '../../../i18n/i18n.service';
import { FOOTER_I18N } from './footer.i18n';
import { HEADER_I18N } from '../header/header.i18n';
import { CONTACT } from '../../../config/contact.config';
import { BEESES_URL } from '../../../pages/urunlerimiz/urunlerimiz.data';
import { LocalizePipe } from '../../../i18n/localize.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LocalizePipe, RouterLink, BrandPipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  t = localized(FOOTER_I18N);
  private nav = localized(HEADER_I18N);
  contact = CONTACT;
  currentYear = new Date().getFullYear();

  /** Same solution list as the header menu, so both stay in sync */
  solutions = computed(() => 
    this.nav().nav.find(item => item.children?.[0]?.route?.startsWith('/cozumlerimiz/'))?.children ?? []
  );

  brands: { name: string; href?: string; route?: string; fragment?: string }[] = [
    { name: 'Beeses Audio', href: BEESES_URL },
    { name: 'Piltek Elektronik', route: '/kurumsal/markalarimiz', fragment: 'piltek' },
    { name: 'IOCAR Electrical', route: '/kurumsal/markalarimiz', fragment: 'iocar' }
  ];

  mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Oruçreis Mah. Giyimkent Sitesi 16.Sokak No:112-114 34235 Esenler İstanbul');
}

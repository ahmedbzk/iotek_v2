import { Component, computed } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { localized } from '../../../i18n/i18n.service';
import { FOOTER_I18N } from './footer.i18n';
import { HEADER_I18N } from '../header/header.i18n';
import { CONTACT } from '../../../config/contact.config';
import { BEESES_URL } from '../../../pages/urunlerimiz/urunlerimiz.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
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

  brands = [
    { name: 'Beeses Audio', href: BEESES_URL },
    { name: 'Piltek Elektronik', route: '/kurumsal/markalarimiz' },
    { name: 'IOCAR Electrical', route: '/kurumsal/markalarimiz' }
  ];

  mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Oruçreis Mah. Giyimkent Sitesi 16.Sokak No:112-114 34235 Esenler İstanbul');
}

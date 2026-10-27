import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageBannerComponent } from '../../components/layout/page-banner/page-banner.component';
import { ContactFormComponent } from '../../components/shared/contact-form/contact-form.component';
import { localized } from '../../i18n/i18n.service';
import { CONTACT_I18N } from './contact.i18n';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, PageBannerComponent, ContactFormComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  t = localized(CONTACT_I18N);
}

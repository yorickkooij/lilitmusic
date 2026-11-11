import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslationService } from '../services/translation.service';
import getUnicodeFlagIcon from 'country-flag-icons/unicode'
import { AuthenticationService } from '../services/authentication.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NavbarComponent {

  public getFlag = getUnicodeFlagIcon;
  constructor(public translationService: TranslationService, public auth: AuthenticationService) {
  }
  changeLanguage(): void {
    this.translationService.nextLanguage();
  }
}

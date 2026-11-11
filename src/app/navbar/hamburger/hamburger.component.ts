import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { TranslationService } from '../../services/translation.service';
import getUnicodeFlagIcon from 'country-flag-icons/unicode'

@Component({
    selector: 'app-hamburger',
    templateUrl: './hamburger.component.html',
    styleUrls: ['./hamburger.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HamburgerComponent {
  public getFlag = getUnicodeFlagIcon;
  constructor(public translationService: TranslationService, public auth: AuthenticationService) {
  }
  changeLanguage(): void {
    this.translationService.nextLanguage();
  }

}

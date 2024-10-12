import { Component } from '@angular/core';
import { AuthenticationService } from 'src/app/services/authentication.service';
import { TranslationService } from 'src/app/services/translation.service';
import getUnicodeFlagIcon from 'country-flag-icons/unicode'

@Component({
  selector: 'app-hamburger',
  templateUrl: './hamburger.component.html',
  styleUrls: ['./hamburger.component.scss']
})
export class HamburgerComponent {
  public getFlag = getUnicodeFlagIcon;
  constructor(public translationService: TranslationService, public auth: AuthenticationService) {
  }
  changeLanguage(): void {
    this.translationService.nextLanguage();
  }

}

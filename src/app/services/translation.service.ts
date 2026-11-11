import { Directive, ElementRef, EventEmitter, Injectable, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subscription } from 'rxjs';

@Directive({
    selector: '[translationID]',
    standalone: false
})
export class TranslationDirective implements OnDestroy, OnInit {
  @Input() translationID = '';
  private sub: Subscription = new Subscription();

  constructor( private el: ElementRef, private translationService: TranslationService) {}
  ngOnInit(): void {
    this.sub.add(this.translationService.localeChange.subscribe( () => {
      this.translate();
    }));
    this.translate();
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
  translate(): void {
    const t = this.translationService.translateString(this.translationID);
    if(t) {
      this.el.nativeElement.innerText = t;
    }
  }
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  @Output() localeChange: EventEmitter<string> = new EventEmitter();
  private dictionary: {locale: string, translations: {id: string, translation: string}[]}[] = [];
  private currentLanguage: string = 'gb';

  constructor() {
    this.addDutch();
    this.addEnglish();
  }

  public getCurrentLanguage(): string {
    return this.currentLanguage;
  }

  public changeLanguage(locale: string): void {
    this.currentLanguage = locale || this.currentLanguage;
    this.localeChange.emit(this.currentLanguage);
  }
  public nextLanguage(): void {
    console.log('changelanguage');
    const i = this.dictionary.findIndex(entry => entry.locale === this.currentLanguage);
    if (i === null || i === undefined || i === this.dictionary.length - 1) {
      this.changeLanguage(this.dictionary[0].locale);
    } else {
      this.changeLanguage(this.dictionary[i + 1].locale);
    }
  }

  public translateString(identifier: string): string | undefined | null {
    return this.dictionary.find(languages => languages.locale === this.currentLanguage)
      ?.translations.find(t => t.id === identifier)?.translation;
  }

  private addDutch(): void {
    const translations: {id: string, translation: string}[] = [
      // Agenda
      {id: 'agenda.soldout', translation: 'Uitverkocht'},
      {id: 'agenda.buy-tickets', translation: 'Koop Tickets →'},
      {id: 'agenda.info-follows', translation: 'Meer Info Volgt...'},
      {id: 'agenda.shows', translation: 'Optredens'},
      {id: 'agenda.empty', translation: 'Er zijn geen optredens gepland. Hou de website in de gaten voor het laatste nieuws!'},
      // Bio
      {id: 'bio.1', translation: 'Lilit is een muziekduo uit de Zaanstreek en bestaat uit multi-instrumentalist en producer Siego Rosier en singer-songwriter en gitarist Lilit Martirosova.'},
      {id: 'bio.2', translation: 'De muziek van Lilit is geïnspireerd door grunge, shoegaze en folk muziek.'},
      // Contact
      {id: 'contact.name', translation: 'Naam'},
      {id: 'contact.name-error', translation: 'Vul een naam in.'},
      {id: 'contact.email', translation: 'Email-adres'},
      {id: 'contact.email-error', translation: 'Vul een email-adres in.'},
      {id: 'contact.message', translation: 'Bericht'},
      {id: 'contact.message-error', translation: 'Vul een bericht in.'},
      {id: 'contact.submit', translation: 'Verstuur'},
      {id: 'contact.succes', translation: 'Het bericht is succesvol verzonden!'},
      {id: 'header.socials', translation: 'Volg ons ook via:'}
    ];
    this.dictionary.push({locale: 'gb', translations});
  }
  private addEnglish(): void {
    const translations: {id: string, translation: string}[] = [
      // Agenda
      {id: 'agenda.soldout', translation: 'Sold Out'},
      {id: 'agenda.buy-tickets', translation: 'Buy Tickets →'},
      {id: 'agenda.info-follows', translation: 'More Info Soon...'},
      {id: 'agenda.shows', translation: 'Gigs'},
      {id: 'agenda.empty', translation: 'There are no upcoming gigs. Keep an eye on our website for the latest news!'},
      // Bio
      {id: 'bio.1', translation: 'Lilit is a Dutch music duo consisting of multi-instrumentalist and producer Siego Rosier and singer-songwriter and guitarist Lilit Martirosova.'},
      {id: 'bio.2', translation: 'Their music is inspired by grunge, shoegaze and folk music.'},
      // Contact
      {id: 'contact.name', translation: 'Name'},
      {id: 'contact.name-error', translation: 'Fill in your name.'},
      {id: 'contact.email', translation: 'Email-address'},
      {id: 'contact.email-error', translation: 'Fill in your email-address.'},
      {id: 'contact.message', translation: 'Message'},
      {id: 'contact.message-error', translation: 'Fill in a message.'},
      {id: 'contact.submit', translation: 'Submit'},
      {id: 'contact.succes', translation: 'Your message has been sent!'},
      {id: 'header.socials', translation: 'Follow us here:'}
    ];
    this.dictionary.push({locale: 'nl', translations});
  }
}

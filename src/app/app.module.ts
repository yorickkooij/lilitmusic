import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { BioComponent } from './public/bio/bio.component';
import { HomeComponent } from './public/home/home.component';
import { AgendaComponent } from './public/agenda/agenda.component';
import { AgendaItemComponent } from './public/agenda/agenda-item/agenda-item.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ContactComponent } from './public/contact/contact.component';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { TranslationDirective } from './services/translation.service';
import { HttpClientModule } from '@angular/common/http';
import { MessagesComponent } from './private/messages/messages.component';
import { AgendaEditorComponent } from './private/agenda-editor/agenda-editor.component';
import { DatePipe } from '@angular/common';
import { LoginComponent } from './private/login/login.component';
import { SocialsComponent } from './public/socials/socials.component';
import { NgxPageScrollCoreModule } from 'ngx-page-scroll-core';
import { NgxPageScrollModule } from 'ngx-page-scroll';
import { HamburgerComponent } from './navbar/hamburger/hamburger.component';
import { AlphabetPageComponent } from 'src/alphabet/alphabet-page.component';
import { LetterComponent } from 'src/alphabet/letter/letter.component';
import { MatchingExcerciseComponent } from 'src/alphabet/exercises/matching-excercise/matching-excercise.component';

@NgModule({
  declarations: [
    AppComponent,
    BioComponent,
    HomeComponent,
    AgendaComponent,
    AgendaItemComponent,
    NavbarComponent,
    ContactComponent,
    TranslationDirective,
    MessagesComponent,
    AgendaEditorComponent,
    LoginComponent,
    SocialsComponent,
    HamburgerComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgxPageScrollCoreModule.forRoot({duration: 850, easingLogic: (t: number, b: number, c: number, d: number): number => {
      if (t === 0) { return b; } if (t === d) { return b + c; }
      if ((t /= d / 2) < 1) { return c / 2 * Math.pow(2, 10 * (t - 1)) + b; }
      return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
    }}),
    NgxPageScrollModule,
    AlphabetPageComponent,
    LetterComponent,
    MatchingExcerciseComponent
  ],
  providers: [
    [DatePipe]
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

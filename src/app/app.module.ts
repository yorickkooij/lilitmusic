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
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { MessagesComponent } from './private/messages/messages.component';
import { AgendaEditorComponent } from './private/agenda-editor/agenda-editor.component';
import { DatePipe } from '@angular/common';
import { LoginComponent } from './private/login/login.component';
import { SocialsComponent } from './public/socials/socials.component';
import { NgxPageScrollCoreModule } from 'ngx-page-scroll-core';
import { NgxPageScrollModule } from 'ngx-page-scroll';
import { HamburgerComponent } from './navbar/hamburger/hamburger.component';

@NgModule({ declarations: [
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
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        ReactiveFormsModule,
        NgxPageScrollCoreModule.forRoot({ duration: 850, easingLogic: (t: number, b: number, c: number, d: number): number => {
                if (t === 0) {
                    return b;
                }
                if (t === d) {
                    return b + c;
                }
                if ((t /= d / 2) < 1) {
                    return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
                }
                return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
            } }),
        NgxPageScrollModule], providers: [
        [DatePipe],
        provideHttpClient(withXhr(), withInterceptorsFromDi())
    ] })
export class AppModule { }

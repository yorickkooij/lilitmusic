import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgendaEditorComponent } from './private/agenda-editor/agenda-editor.component';
import { AgendaComponent } from './public/agenda/agenda.component';
import { BioComponent } from './public/bio/bio.component';
import { ContactComponent } from './public/contact/contact.component';
import { HomeComponent } from './public/home/home.component';
import { MessagesComponent } from './private/messages/messages.component';
import { LoginComponent } from './private/login/login.component';
import { AuthGuard } from './private/authguard.guard';
import { AlphabetPageComponent } from 'src/alphabet/alphabet-page.component';

const routes: Routes = [
  {path: 'bio', component: BioComponent},
  {path: 'agenda', component: AgendaComponent},
  {path: 'contact', component: ContactComponent},
  {path: 'messages', component: MessagesComponent, canActivate: [AuthGuard]},
  {path: 'agenda-editor', component: AgendaEditorComponent, canActivate: [AuthGuard]},
  {path: 'login', component: LoginComponent},
  {path: 'alphabet', component: AlphabetPageComponent},
  {path: '**', component: HomeComponent}
]

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }

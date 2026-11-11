import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService, tokenResponse } from '../../services/authentication.service';

@Component({
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class LoginComponent {

  form: FormGroup;
  constructor(fb: FormBuilder, private http: HttpClient, private auth: AuthenticationService, private router: Router) {
    this.form = fb.group({
      email: '',
      password: ''
    })
  }

  login(): void {
    this.http.post('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyB48RIwXX-iS7-hUD71_nonhtT0q3sn3d0',
      {...this.form.value, returnSecureToken: true} ).toPromise().then( response => {
        console.log(response);
        this.auth.login(response as tokenResponse);
        this.router.navigate(['/home']);
      }, error => {
        console.log(error);
        alert('Inloggen Mislukt');
      }
    );
  }

}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { take } from 'rxjs';

@Component({
    selector: 'app-contact-component',
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContactComponent {
  constructor(private http: HttpClient){}
  contactForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    message: new FormControl('')
  });
  showSuccesMessage = false;

  public onSubmit(): void {
    console.log(this.contactForm.value);
    const request = this.http.post('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/messages.json',
      { ...this.contactForm.value, timestamp: new Date().toUTCString() });
    request.subscribe(response => {
      console.log(response);
      this.contactForm.reset();
      this.showSuccesMessage = true;
      this.contactForm.valueChanges.pipe(take(1)).subscribe(() => this.showSuccesMessage = false);
    }, error =>{
      console.log(error);
      alert('Er ging iets mis tijdens het versturen van je bericht!');
    });

  }
}

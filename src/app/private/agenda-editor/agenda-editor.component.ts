import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
    templateUrl: './agenda-editor.component.html',
    styleUrls: ['./agenda-editor.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AgendaEditorComponent implements OnInit {
  formGroup: FormGroup;
  formArray: FormArray;
  constructor(private fb: FormBuilder, private http: HttpClient, private auth: AuthenticationService) {
    this.formArray = fb.array([]);
    this.formGroup = fb.group({ dates: this.formArray });
  }

  ngOnInit(): void {
    this.http.get<any>('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/tourdates.json').toPromise().then(response => {
      if(!response) { return; }
      Object.values(response as Object).forEach(date => {
        const tourdate = this.newDate();
        tourdate.controls['date'].setValue(date?.date || '');
        tourdate.controls['venue'].setValue(date?.venue || '');
        tourdate.controls['ticketLink'].setValue(date?.ticketLink || '');
        tourdate.controls['uitverkocht'].setValue(date?.uitverkocht || false);
        this.formArray.push(tourdate);
      });
    });
  }
  addDate(): void {
    this.formArray.push(this.newDate());
  }
  newDate(): FormGroup {
    return this.fb.group({
      date: '',
      venue: '',
      ticketLink: '',
      uitverkocht: false
    });
 }
 saveForm(): void {
  this.http.put<any>('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/tourdates.json?auth='+this.auth.getToken(),
    this.formGroup.value.dates).toPromise().then(
    response => console.log(response), error => console.log(error)
  )
 }
 moveUp(i: number): void {
  if(i<=0){return;}
  const current = this.formArray.at(i);
  this.formArray.removeAt(i);
  this.formArray.insert(i-1, current);
 }
 moveDown(i: number): void {
  if(i>=this.formArray.length - 1){return;}
  const current = this.formArray.at(i);
  this.formArray.removeAt(i);
  this.formArray.insert(i+1, current);
}
delete(i: number): void {
  this.formArray.removeAt(i);
}
}

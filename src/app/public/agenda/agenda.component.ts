import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TourDate } from './agenda-item/agenda-item.component';

@Component({
    selector: 'app-agenda-component',
    templateUrl: './agenda.component.html',
    styleUrls: ['./agenda.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AgendaComponent implements OnInit {

  tourDates: TourDate[] = [];
  constructor(private http: HttpClient, private datePipe: DatePipe) {}

  ngOnInit(): void {
    this.http.get<any>('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/tourdates.json').toPromise().then(response => {
      if(!response) { return; }
      Object.values(response as Object).forEach(date => {
        this.tourDates.push(date as TourDate);
      });
    });
  }

}

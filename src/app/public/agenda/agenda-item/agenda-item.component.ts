import { Component, Input } from '@angular/core';

export type TourDate = {
  date: string,
  venue: string,
  ticketLink?: string,
  uitverkocht?: boolean
}

@Component({
  selector: 'app-agenda-item',
  templateUrl: './agenda-item.component.html',
  styleUrls: ['./agenda-item.component.scss']
})
export class AgendaItemComponent {
  constructor() {}

  @Input() info: TourDate = {date: 'T.B.A.', venue: 'Tivoli | Utrecht', ticketLink: 'http://www.nos.nl'};

}

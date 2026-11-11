import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MessagingService } from '../../services/messaging.service';

@Component({
    templateUrl: './messages.component.html',
    styleUrls: ['./messages.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MessagesComponent {

  constructor(public messages: MessagingService) { }

  public deleteMessage(key: string | undefined) {
    if(key) { this.messages.deleteMessage(key); }
  }

}

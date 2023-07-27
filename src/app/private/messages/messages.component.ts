import { Component } from '@angular/core';
import { MessagingService } from 'src/app/services/messaging.service';

@Component({
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss']
})
export class MessagesComponent {

  constructor(public messages: MessagingService) { }

  public deleteMessage(key: string | undefined) {
    if(key) { this.messages.deleteMessage(key); }
  }

}

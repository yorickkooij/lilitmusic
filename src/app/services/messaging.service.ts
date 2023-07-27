import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthenticationService } from './authentication.service';

export type Message = {
  name: string;
  email: string;
  message: string;
  key? : string;
  timestamp? : string;
}
@Injectable({
  providedIn: 'root'
})
export class MessagingService {
  public messages: Message[] = [];

  constructor(private http: HttpClient, private auth: AuthenticationService) {
    http.get<any>('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/messages.json?auth='+this.auth.getToken()
    ).toPromise().then(response => {
      const keys = Object.keys(response as Object);
      for(let i = keys.length - 1; i >=0 ; i--) {
        this.messages.push({...((response as any)[keys[i]] as Message), key: keys[i]})
      }
    });
  }
  public storeMessage(message: Message): void {
    this.http.post('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/messages.json', message).toPromise().then(response => {
      console.log(response);
    });
  }
  public deleteMessage(key: string) {
    this.http.delete('https://website-lilit-default-rtdb.europe-west1.firebasedatabase.app/messages/'+key+'.json?auth='+this.auth.getToken()
    ).subscribe(response => {
      console.log(response);
      this.messages = this.messages.filter(message => message.key !== key);
    }, error => {
      console.log(error);
    });
  }
}

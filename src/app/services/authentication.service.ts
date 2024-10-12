import { Injectable } from '@angular/core';

export type tokenResponse = {
  idToken: string,
  email: string,
  refreshToken: string,
  expiresIn: string,
  localId: string,
  registered: string
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private token: tokenResponse | undefined = undefined;
  private expirationTime: Date | undefined = undefined;
  public login(token: tokenResponse): void {
    if(!token.registered) {
      return;
    }
    this.token = token;
    this.expirationTime = new Date(Date.now());
    this.expirationTime = new Date(this.expirationTime.getTime() + 1000 * +this.token.expiresIn);
  }
  public isLoggedIn(): boolean {
    return !!(this.token && this.expirationTime && Date.now() < (this.expirationTime).getTime());
  }
  public getToken(): string {
    return this.token?.idToken ?? '';
  }
}

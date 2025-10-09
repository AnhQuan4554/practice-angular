import { Injectable } from '@angular/core';
import { UserInterface } from '../types/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user: UserInterface | null = null;

  loginSuccess(user: any, token: string) {
    this.user = user;
    localStorage.setItem('auth_token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() {
    return this.user ?? JSON.parse(localStorage.getItem('user') || 'null');
  }

  getToken() {
    return localStorage.getItem('auth_token');
  }

  logout() {
    this.user = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}

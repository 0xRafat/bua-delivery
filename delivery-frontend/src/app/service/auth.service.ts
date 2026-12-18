import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CurrentUser } from '../models/current-user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private url = 'http://localhost:8080';
  private credentials: string | null = null;
  private username: string = '';
  private role: string = '';

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    this.credentials = btoa(username + ':' + password);
    this.username = username;
  }

  logout() {
    this.credentials = null;
    this.username = '';
    this.role = '';
  }

  getCredentials() {
    return this.credentials;
  }

  getCurrentUser(): Observable<CurrentUser> {
    return this.http.get<CurrentUser>(this.url + '/auth/me');
  }

  setRole(role: string) {
    this.role = role;
  }

  getUsername() {
    return this.username;
  }

  isLoggedIn() {
    return this.role !== '';
  }

  isAdmin() {
    return this.role === 'ROLE_ADMIN';
  }

}

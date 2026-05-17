import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'jwt_token';
  private BaseUrl = 'https://localhost:7173'

  constructor(private http: HttpClient) { }

  login(credentials: { userName: string; password: string }) {
    console.log('Attempting login with credentials:', credentials);
    return this.http.post<LoginResponse>(this.BaseUrl + '/api/Account/login', credentials, { withCredentials: true }).pipe(
      map((res) => {
        if (res?.token) {
          //alert('login successfull..');
          //localStorage.setItem(this.tokenKey, res.token);
        } else {
          throw new Error('No token returned');
        }
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Decode JWT payload and return parsed object (or null)
  getUser(): any | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const parts = token.split('.');
      if (parts.length < 2) return null;
      const payload = parts[1];
      const padded = payload.padEnd(payload.length + (4 - (payload.length % 4)) % 4, '=');
      const base64 = padded.replace(/-/g, '+').replace(/_/g, '/');
      const json = atob(base64);
      return JSON.parse(json);
    } catch (e) {
      return null;
    }
  }
}

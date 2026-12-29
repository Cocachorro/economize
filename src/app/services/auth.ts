import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Service()
export class Auth {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private readonly tokenKey = 'economize_token';

  login(email: string, senha: string): Observable<{ mensagem: string; token: string }> {
    return this.http.post<{ mensagem: string; token: string }>(`${this.apiUrl}/auth/login`, { email, senha });
  }
  registrar(nome: string, email: string, senha: string): Observable<{ mensagem: string }> {
    return this.http.post<{ mensagem: string }>(`${this.apiUrl}/auth/register`, { nome, email, senha });
  }
  saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }
  estaLogado(): boolean {
    return !!this.getToken();
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/auth.model';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private tokenService = inject(TokenService);
  private api = environment.apiURL;

  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, payload).pipe(
      tap((response) => {
        this.tokenService.saveSession(response.data.token, response.data.usuario);
      })
    );
  }

  profile() {
    return this.http.get(`${this.api}/auth/perfil`);
  }

  logout(): void {
    this.tokenService.clear();
  }
}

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

  /*login(payload: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, payload).pipe(
      tap((response) => {
        console.log(response);
        this.tokenService.saveSession(response.datos.token, response.datos.usuario);
      })
    );
  }*/

  login(payload: LoginRequest): Observable<any> {
    return this.http.post<any>(`${this.api}/auth/login`, payload).pipe(
      tap((response) => {
        /*console.log('LOGIN RESPONSE:', response);
        console.log('TOKEN:', response?.data?.token);
        console.log('USUARIO:', response?.data?.usuario);*/

        if (response?.data?.token && response?.data?.usuario) {
          this.tokenService.saveSession(response.data.token, response.data.usuario);
        } else {
          console.error('La respuesta no contiene data.token o data.usuario');
        }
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

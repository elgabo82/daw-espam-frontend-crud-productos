import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private api = `${environment.apiURL}/usuarios`;

  getAll() {
    return this.http.get<any>(this.api);
  }

  getById(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  create(payload: any) {
    return this.http.post<any>(this.api, payload);
  }

  update(id: number, payload: any) {
    return this.http.put<any>(`${this.api}/${id}`, payload);
  }

  delete(id: number) {
    return this.http.delete<any>(`${this.api}/${id}`);
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private api = `${environment.apiURL}/categorias`;

  getAll() {
    return this.http.get<any>(this.api);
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

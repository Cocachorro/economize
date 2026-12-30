import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import type { Categoria, CategoriaPayload, TipoTransacao } from '../models/financeiro';

@Service()
export class CategoriasApi {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/categorias';
  getCategorias(tipo?: TipoTransacao): Observable<Categoria[]> {
    let params = new HttpParams();
    if (tipo !== undefined) {
      params = params.set('tipo', tipo);
    }
    return this.http.get<Categoria[]>(this.apiUrl, { params });
  }
  postCategoria(dados: CategoriaPayload): Observable<{ mensagem: string; categoria: Categoria }> {
    return this.http.post<{ mensagem: string; categoria: Categoria }>(this.apiUrl, dados);
  }
  putCategoria(id: number, dados: CategoriaPayload): Observable<{ mensagem: string; categoria: Categoria }> {
    return this.http.put<{ mensagem: string; categoria: Categoria }>(`${this.apiUrl}/${id}`, dados);
  }
  deleteCategoria(id: number): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/${id}`);
  }
}

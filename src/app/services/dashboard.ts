import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import type { DashboardResumoResposta } from '../models/financeiro';

@Service()
export class DashboardApi {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/dashboard';
  buscaResumo(ano?: number, mes?: number): Observable<DashboardResumoResposta> {
    let params = new HttpParams();
    if (ano !== undefined) {
      params = params.set('ano', String(ano));
    }
    if (mes !== undefined) {
      params = params.set('mes', String(mes));
    }
    return this.http.get<DashboardResumoResposta>(`${this.apiUrl}/resumo`, { params });
  }
}

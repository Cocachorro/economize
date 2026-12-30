import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import type { FiltrosTransacoes, Transacao, TransacaoPayload, TransacoesResposta } from '../models/financeiro';

@Service()
export class TransacoesApi {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/transacoes';

  getTransacoes(filtros?: FiltrosTransacoes): Observable<TransacoesResposta> {
    let params = new HttpParams();
    if (filtros?.ano !== undefined) {
      params = params.set('ano', String(filtros.ano));
    }
    if (filtros?.id_categoria !== undefined) {
      params = params.set('id_categoria', String(filtros.id_categoria));
    }
    if (filtros?.mes !== undefined) {
      params = params.set('mes', String(filtros.mes));
    }
    if (filtros?.tipo !== undefined) {
      params = params.set('tipo', filtros.tipo);
    }

    return this.http.get<TransacoesResposta>(this.apiUrl, { params });
  }

  postTransacao(dados: TransacaoPayload): Observable<{ mensagem: string; transacao: Transacao }> {
    return this.http.post<{ mensagem: string; transacao: Transacao }>(this.apiUrl, dados);
  }

  putTransacao(id: number, dados: TransacaoPayload): Observable<{ mensagem: string; transacao?: Transacao }> {
    return this.http.put<{ mensagem: string; transacao?: Transacao }>(`${this.apiUrl}/${id}`, dados);
  }

  deleteTransacao(id: number): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/${id}`);
  }
}

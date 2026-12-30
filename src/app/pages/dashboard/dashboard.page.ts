import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonProgressBar,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

import type { DashboardResumoResposta } from '../../models/financeiro';
import { Auth } from '../../services/auth';
import { DashboardApi } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  imports: [
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonProgressBar,
    IonSpinner,
    IonText,
    IonTitle,
    IonToolbar,
    RouterLink,
  ],
})
export class DashboardPage {
  private router = inject(Router);
  private api = inject(DashboardApi);
  private auth = inject(Auth);
  private readonly meses = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];
  ano = signal(new Date().getFullYear());
  mes = signal(new Date().getMonth() + 1);
  dados = signal<DashboardResumoResposta | null>(null);
  carregando = signal(false);
  erroMensagem = signal('');

  carregarResumo(): void {
    this.carregando.set(true);
    this.erroMensagem.set('');
    this.api.buscaResumo(this.ano(), this.mes()).subscribe({
      next: (resposta) => {
        this.dados.set(resposta);
        this.carregando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.carregando.set(false);
        if (err.status === 401) {
          return this.sair();
        }
        const body = err.error as { mensagem?: string; message?: string } | null;
        this.erroMensagem.set(body?.mensagem ?? body?.message ?? 'Erro ao conectar com a API.');
      },
    });
  }

  ionViewWillEnter(): void {
    this.carregarResumo();
  }

  mesAnterior(): void {
    if (this.mes() === 1) {
      this.mes.set(12);
      this.ano.set(this.ano() - 1);
    } else {
      this.mes.set(this.mes() - 1);
    }
    this.carregarResumo();
  }
  mesProximo(): void {
    if (this.mes() === 12) {
      this.mes.set(1);
      this.ano.set(this.ano() + 1);
    } else {
      this.mes.set(this.mes() + 1);
    }
    this.carregarResumo();
  }
  nomeMes(): string {
    return this.meses[this.mes() - 1] ?? '';
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
  }

  sair(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  constructor() {
    addIcons({ ...allIcons });
  }
}

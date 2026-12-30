import { CommonModule } from '@angular/common';
import type { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

import type { Categoria, FiltrosTransacoes, TipoTransacao, Transacao } from '../../models/financeiro';
import { Auth } from '../../services/auth';
import { CategoriasApi } from '../../services/categorias';
import { TransacoesApi } from '../../services/transacoes';

@Component({
  selector: 'app-transacoes',
  templateUrl: './transacoes.page.html',
  styleUrls: ['./transacoes.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonSelect,
    IonSelectOption,
    IonSpinner,
    IonText,
    IonTitle,
    IonToolbar,
    RouterLink,
  ],
})
export class TransacoesPage {
  private router = inject(Router);
  private apiTran = inject(TransacoesApi);
  private apiCat = inject(CategoriasApi);
  private auth = inject(Auth);
  ano = signal(new Date().getFullYear());
  mes = signal(new Date().getMonth() + 1);
  filtroTipo = signal<TipoTransacao | ''>('');
  filtroCat = signal<number | null>(null);
  carregando = signal(false);
  erroMensagem = signal('');
  transacoes = signal<Transacao[]>([]);
  categorias = signal<Categoria[]>([]);
  modalAberto = signal(false);
  editandoId = signal<number | null>(null);
  salvando = signal(false);
  erroModal = signal('');
  formTipo = signal<TipoTransacao>('saida');
  formIdCat = signal<number | null>(null);
  formDesc = signal('');
  formValor = signal<number | null>(null);
  formData = signal('');
  categoriasModal = computed(() => {
    return this.categorias().filter((c) => c.id_categoria === this.formIdCat());
  });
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
  categoriasFiltradas = computed(() => {
    const tipo = this.filtroTipo();
    const lista = this.categorias();
    if (tipo === '') {
      return lista;
    }
    return lista.filter((c) => c.tipo === tipo);
  });

  carregarTrans(): void {
    this.carregando.set(true);
    this.erroMensagem.set('');
    const filtros: FiltrosTransacoes = { ano: this.ano(), mes: this.mes() };
    const tipo = this.filtroTipo();
    const idCat = this.filtroCat();

    if (tipo !== '') {
      filtros.tipo = tipo;
    }
    if (idCat !== null) {
      filtros.id_categoria = idCat;
    }
    this.apiTran.getTransacoes(filtros).subscribe({
      next: (resposta) => {
        this.transacoes.set(resposta.transacoes);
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

  carregarCat(): void {
    this.apiCat.getCategorias().subscribe({
      next: (lista) => {
        this.categorias.set(lista);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 401) {
          return this.sair();
        }
        const body = err.error as { mensagem?: string; message?: string } | null;
        this.erroMensagem.set(body?.mensagem ?? body?.message ?? 'Erro ao conectar com a API.');
      },
    });
  }

  ionViewWillEnter(): void {
    this.carregarTrans();
    this.carregarCat();
  }

  aoMudarTipo(novoTipo: TipoTransacao | ''): void {
    this.filtroTipo.set(novoTipo);
    this.filtroCat.set(null);
    this.aplicarFiltros();
  }

  mesAnterior(): void {
    if (this.mes() === 1) {
      this.mes.set(12);
      this.ano.set(this.ano() - 1);
    } else {
      this.mes.set(this.mes() - 1);
    }
    this.carregarTrans();
  }
  mesProximo(): void {
    if (this.mes() === 12) {
      this.mes.set(1);
      this.ano.set(this.ano() + 1);
    } else {
      this.mes.set(this.mes() + 1);
    }
    this.carregarTrans();
  }

  aplicarFiltros(): void {
    this.carregarTrans();
  }
  removerFiltro(): void {
    this.filtroTipo.set('');
    this.filtroCat.set(null);
    this.carregarTrans();
  }

  deleteTrans(id: number): void {
    if (!confirm('deseja deletar a transação?')) {
      return;
    }
    this.apiTran.deleteTransacao(id).subscribe({
      next: () => {
        this.transacoes.update((lista) => lista.filter((t) => t.id_transacao !== id));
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

  nomeMes(): string {
    return this.meses[this.mes() - 1] ?? '';
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
  }

  formatarData(dataIso: string): string {
    return dataIso.slice(0, 10).split('-').reverse().join('/');
  }

  sair(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  //dataAtualIso(): string {
    //parei aqui
  //}

  constructor() {
    addIcons({ ...allIcons });
  }
}

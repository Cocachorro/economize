import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonContent, IonInput, IonSpinner, IonText } from '@ionic/angular';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.page.html',
  styleUrls: ['./cadastro.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonCard, IonCardContent, IonInput, IonButton, IonText, IonSpinner],
})
export class CadastroPage {
  private auth = inject(Auth);
  private router = inject(Router);

  nome: string = '';
  email: string = '';
  senha: string = '';
  confirmarSenha: string = '';
  carregando = signal(false);
  erroMensagem = signal('');
  sucessoMensagem = signal('');

  cadastrar(): void {
    const nomeTrim = this.nome.trim();
    const emailTrim = this.email.trim();
    if (!nomeTrim || !emailTrim || !this.senha || !this.confirmarSenha) {
      this.erroMensagem.set('Preencha todos os campos');
      return;
    }
    if (this.senha !== this.confirmarSenha) {
      this.erroMensagem.set('As senhas não coincidem.');
      return;
    }
    this.carregando.set(true);
    this.erroMensagem.set('');
    this.sucessoMensagem.set('');

    this.auth.registrar(nomeTrim, emailTrim, this.senha).subscribe({
      next: (resposta) => {
        this.carregando.set(false);
        this.sucessoMensagem.set(resposta.mensagem || 'Conta criada com sucesso! Redirecionando...');

        setTimeout(() => {
          void this.router.navigateByUrl('/login', { replaceUrl: true });
        }, 1500);
      },
      error: (err: HttpErrorResponse) => {
        this.carregando.set(false);
        const body = err.error as { mensagem?: string; message?: string } | null;
        this.erroMensagem.set(body?.mensagem ?? body?.message ?? 'Erro ao conectar com a API.');
      },
    });
  }
}

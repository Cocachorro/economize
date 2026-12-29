import type { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonContent, IonInput, IonSpinner, IonText } from '@ionic/angular';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [FormsModule, RouterLink, IonContent, IonCard, IonCardContent, IonInput, IonButton, IonText, IonSpinner],
})
export class LoginPage {
  private auth = inject(Auth);
  private router = inject(Router);

  email: string = '';
  senha: string = '';
  carregando: boolean = false;
  erroMensagem: string = '';

  entrar(): void {
    const emailTrim = this.email.trim();
    if (!emailTrim || !this.senha) {
      this.erroMensagem = 'Preencha e-mail e senha';
      return;
    }
    this.carregando = true;
    this.erroMensagem = '';

    this.auth.login(emailTrim, this.senha).subscribe({
      next: (resposta) => {
        this.auth.saveToken(resposta.token);
        this.carregando = false;
        void this.router.navigateByUrl('/dashboard', { replaceUrl: true });
      },
      error: (err: HttpErrorResponse) => {
        console.log('ERRO COMPLETO:', err);
        this.carregando = false;
        const body = err.error as { mensagem?: string; message?: string } | null;
        this.erroMensagem = body?.mensagem ?? body?.message ?? 'Erro ao conectar com a API.';
      },
    });
  }
}

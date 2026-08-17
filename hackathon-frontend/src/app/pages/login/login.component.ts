import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container" style="max-width: 400px;">
      <h2>Connexion</h2>
      <input [(ngModel)]="username" placeholder="Nom d'utilisateur" />
      <input [(ngModel)]="password" type="password" placeholder="Mot de passe" />
      <button (click)="submit()">Se connecter</button>
      <p class="error" *ngIf="error()">{{ error() }}</p>
      <p>Pas de compte ? <a routerLink="/register">S'inscrire</a></p>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = signal<string | null>(null);

  constructor(private auth: AuthService, private router: Router) {}

  submit(): void {
    this.error.set(null);
    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => this.error.set('Identifiants incorrects.')
    });
  }
}

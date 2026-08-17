import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../models/models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container" style="max-width: 400px;">
      <h2>Inscription</h2>
      <input [(ngModel)]="username" placeholder="Nom d'utilisateur" />
      <input [(ngModel)]="password" type="password" placeholder="Mot de passe" />
      <select [(ngModel)]="role">
        <option value="ROLE_PARTICIPANT">Participant</option>
        <option value="ROLE_JURY">Jury</option>
        <option value="ROLE_ADMIN">Administrateur</option>
      </select>
      <button (click)="submit()">S'inscrire</button>
      <p class="error" *ngIf="error()">{{ error() }}</p>
      <p>Déjà un compte ? <a routerLink="/login">Se connecter</a></p>
    </div>
  `
})
export class RegisterComponent {
  username = '';
  password = '';
  role: Role = 'ROLE_PARTICIPANT';
  error = signal<string | null>(null);

  constructor(private auth: AuthService, private router: Router) {}

  submit(): void {
    this.error.set(null);
    this.auth.register({ username: this.username, password: this.password, role: this.role }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => this.error.set("Erreur lors de l'inscription (nom déjà pris ?).")
    });
  }
}

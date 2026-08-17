import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgIf],
  template: `
    <nav *ngIf="auth.isLoggedIn()">
      <a routerLink="/dashboard">Dashboard</a>
      <a routerLink="/teams">Équipes</a>
      <a routerLink="/projects">Projets</a>
      <a routerLink="/jury" *ngIf="auth.getRole() === 'ROLE_JURY'">Évaluation</a>
      <a routerLink="/leaderboard">Classement</a>
      <a (click)="logout()" style="margin-left: auto; cursor: pointer;">Déconnexion ({{ auth.getUsername() }})</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(public auth: AuthService) {}

  logout(): void {
    this.auth.logout();
    window.location.href = '/login';
  }
}

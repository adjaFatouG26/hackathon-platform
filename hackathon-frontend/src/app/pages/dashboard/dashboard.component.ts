import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <h2>Bienvenue, {{ auth.getUsername() }}</h2>
      <p>Rôle : {{ auth.getRole() }}</p>
      <div class="card"><a routerLink="/teams">Gérer mes équipes</a></div>
      <div class="card"><a routerLink="/projects">Voir les projets</a></div>
      <div class="card"><a routerLink="/leaderboard">Classement</a></div>
    </div>
  `
})
export class DashboardComponent {
  constructor(public auth: AuthService) {}
}

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { TeamService } from '../../services/team.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Équipes</h2>

      <div class="card">
        <h3>Créer une équipe</h3>
        <input [(ngModel)]="newTeamName" placeholder="Nom de l'équipe" />
        <button (click)="create()">Créer</button>
      </div>

      @if (teamsResource.isLoading()) {
        <p>Chargement...</p>
      }
      @if (teamsResource.error()) {
        <p class="error">Erreur lors du chargement des équipes.</p>
      }

      @for (team of teamsResource.value(); track team.id) {
        <div class="card">
          <strong>{{ team.name }}</strong> — créée par {{ team.createdBy?.username }}
          <button (click)="join(team.id)">Rejoindre</button>
          <button (click)="leave(team.id)">Quitter</button>
        </div>
      }
    </div>
  `
})
export class TeamsComponent {
  newTeamName = '';

  // RxResource (exige par le cahier des charges) : charge les equipes
  // reactivement et expose isLoading()/error()/value() directement
  teamsResource = rxResource({
    loader: () => this.teamService.getAll()
  });

  constructor(private teamService: TeamService) {}

  create(): void {
    if (!this.newTeamName.trim()) return;
    this.teamService.create(this.newTeamName).subscribe(() => {
      this.newTeamName = '';
      this.teamsResource.reload();
    });
  }

  join(teamId: number): void {
    this.teamService.join(teamId).subscribe(() => this.teamsResource.reload());
  }

  leave(teamId: number): void {
    this.teamService.leave(teamId).subscribe(() => this.teamsResource.reload());
  }
}

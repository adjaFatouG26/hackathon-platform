import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { LeaderboardService } from '../../services/leaderboard.service';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Classement</h2>

      @if (leaderboardResource.isLoading()) {
        <p>Chargement...</p>
      }

      <table>
        <thead>
          <tr><th>#</th><th>Équipe</th><th>Score moyen</th></tr>
        </thead>
        <tbody>
          @for (entry of leaderboardResource.value(); track entry.teamId; let i = $index) {
            <tr>
              <td>{{ i + 1 }}</td>
              <td>{{ entry.teamName }}</td>
              <td>{{ entry.averageScore | number: '1.1-1' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class LeaderboardComponent {
  leaderboardResource = rxResource({
    loader: () => this.leaderboardService.getLeaderboard()
  });

  constructor(private leaderboardService: LeaderboardService) {}
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { EvaluationService } from '../../services/evaluation.service';

@Component({
  selector: 'app-jury',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Évaluation des projets (Jury)</h2>

      @for (project of projectsResource.value(); track project.id) {
        <div class="card">
          <strong>{{ project.title }}</strong>
          <p>{{ project.description }}</p>
          <input [(ngModel)]="scores[project.id]" type="number" min="0" max="20" placeholder="Note /20" />
          <textarea [(ngModel)]="comments[project.id]" placeholder="Commentaire"></textarea>
          <button (click)="evaluate(project.id)">Noter</button>
        </div>
      }
    </div>
  `
})
export class JuryComponent {
  scores: Record<number, number> = {};
  comments: Record<number, string> = {};

  projectsResource = rxResource({
    loader: () => this.evaluationService.getProjectsToEvaluate()
  });

  constructor(private evaluationService: EvaluationService) {}

  evaluate(projectId: number): void {
    const score = this.scores[projectId];
    const comment = this.comments[projectId] ?? '';
    if (score == null) return;

    this.evaluationService.evaluate(projectId, score, comment).subscribe(() => {
      alert('Note enregistrée.');
    });
  }
}

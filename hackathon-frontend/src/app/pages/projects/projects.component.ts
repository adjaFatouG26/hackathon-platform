import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>Projets</h2>

      <div class="card">
        <h3>Soumettre un projet</h3>
        <input [(ngModel)]="title" placeholder="Titre" />
        <textarea [(ngModel)]="description" placeholder="Description"></textarea>
        <input [(ngModel)]="githubLink" placeholder="Lien GitHub (optionnel)" />
        <input [(ngModel)]="teamId" type="number" placeholder="ID de mon équipe" />
        <button (click)="submit()">Soumettre</button>
      </div>

      @if (projectsResource.isLoading()) {
        <p>Chargement...</p>
      }

      @for (project of projectsResource.value(); track project.id) {
        <div class="card">
          <strong>{{ project.title }}</strong> — équipe {{ project.team?.name }}
          <p>{{ project.description }}</p>
          @if (project.githubLink) {
            <a [href]="project.githubLink" target="_blank">Voir le code</a>
          }
        </div>
      }
    </div>
  `
})
export class ProjectsComponent {
  title = '';
  description = '';
  githubLink = '';
  teamId!: number;

  projectsResource = rxResource({
    loader: () => this.projectService.getAll()
  });

  constructor(private projectService: ProjectService) {}

  submit(): void {
    if (!this.title.trim() || !this.teamId) return;
    this.projectService
      .submit({ title: this.title, description: this.description, githubLink: this.githubLink }, this.teamId)
      .subscribe(() => {
        this.title = '';
        this.description = '';
        this.githubLink = '';
        this.projectsResource.reload();
      });
  }
}

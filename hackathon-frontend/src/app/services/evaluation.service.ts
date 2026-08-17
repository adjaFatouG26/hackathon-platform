import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Evaluation, Project } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EvaluationService {
  private base = `${environment.apiUrl}/jury`;

  constructor(private http: HttpClient) {}

  getProjectsToEvaluate(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/projects`);
  }

  evaluate(projectId: number, score: number, comment: string): Observable<Evaluation> {
    return this.http.post<Evaluation>(`${this.base}/evaluations`, { projectId, score, comment });
  }
}

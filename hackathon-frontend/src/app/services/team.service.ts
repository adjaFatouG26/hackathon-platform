import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Team, TeamMember } from '../models/models';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private base = `${environment.apiUrl}/teams`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Team[]> {
    return this.http.get<Team[]>(this.base);
  }

  create(name: string): Observable<Team> {
    return this.http.post<Team>(this.base, { name });
  }

  join(teamId: number): Observable<TeamMember> {
    return this.http.post<TeamMember>(`${this.base}/${teamId}/join`, {});
  }

  leave(teamId: number): Observable<void> {
    return this.http.post<void>(`${this.base}/${teamId}/leave`, {});
  }

  getMembers(teamId: number): Observable<TeamMember[]> {
    return this.http.get<TeamMember[]>(`${this.base}/${teamId}/members`);
  }
}

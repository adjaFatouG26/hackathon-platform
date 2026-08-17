export type Role = 'ROLE_ADMIN' | 'ROLE_PARTICIPANT' | 'ROLE_JURY';

export interface User {
  id: number;
  username: string;
  role: Role;
}

export interface Team {
  id: number;
  name: string;
  createdBy: User;
}

export interface TeamMember {
  id: number;
  user: User;
  team: Team;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  githubLink: string;
  team: Team;
}

export interface Evaluation {
  id: number;
  score: number;
  comment: string;
  project: Project;
  jury: User;
}

export interface LeaderboardEntry {
  teamId: number;
  teamName: string;
  averageScore: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
}

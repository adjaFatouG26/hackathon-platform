package com.hackathon.Service;

import com.hackathon.Repository.ProjectRepository;
import com.hackathon.Repository.TeamRepository;
import com.hackathon.entities.Project;
import com.hackathon.entities.Team;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TeamRepository teamRepository;

    public Project submitProject(Project project, Integer teamId) {
        Team team = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Equipe introuvable"));
        project.setTeam(team);
        return projectRepository.save(project);
    }

    public Project updateProject(Integer id, Project updated) {
        // NOTE : pour respecter "modifier avant deadline" (5.3), il faudra
        // ajouter un champ deadline et verifier LocalDateTime.now().isBefore(deadline) ici.
        Project existing = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projet introuvable"));
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setGithubLink(updated.getGithubLink());
        return projectRepository.save(existing);
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Project getById(Integer id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projet introuvable"));
    }
}

package com.hackathon.Service;

import com.hackathon.Repository.EvaluationRepository;
import com.hackathon.Repository.ProjectRepository;
import com.hackathon.dto.LeaderboardEntry;
import com.hackathon.entities.Evaluation;
import com.hackathon.entities.Project;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaderboardService {

    private final ProjectRepository projectRepository;
    private final EvaluationRepository evaluationRepository;

    public List<LeaderboardEntry> getLeaderboard() {
        List<Project> projects = projectRepository.findAll();

        return projects.stream()
                .map(this::toEntry)
                .sorted(Comparator.comparing(LeaderboardEntry::getAverageScore).reversed())
                .toList();
    }

    private LeaderboardEntry toEntry(Project project) {
        List<Evaluation> evaluations = evaluationRepository.findByProjectId(project.getId());

        double average = evaluations.stream()
                .mapToInt(Evaluation::getScore)
                .average()
                .orElse(0.0);

        return new LeaderboardEntry(project.getTeam().getId(), project.getTeam().getName(), average);
    }
}

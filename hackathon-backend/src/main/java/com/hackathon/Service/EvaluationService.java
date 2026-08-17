package com.hackathon.Service;

import com.hackathon.Repository.EvaluationRepository;
import com.hackathon.Repository.ProjectRepository;
import com.hackathon.Repository.UserRepository;
import com.hackathon.entities.Evaluation;
import com.hackathon.entities.Project;
import com.hackathon.entities.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public Evaluation evaluate(Integer projectId, String juryUsername, Integer score, String comment) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Projet introuvable"));
        User jury = userRepository.findByUsername(juryUsername)
                .orElseThrow(() -> new RuntimeException("Jury introuvable"));

        Evaluation evaluation = new Evaluation();
        evaluation.setProject(project);
        evaluation.setJury(jury);
        evaluation.setScore(score);
        evaluation.setComment(comment);
        return evaluationRepository.save(evaluation);
    }

    public List<Evaluation> getByProject(Integer projectId) {
        return evaluationRepository.findByProjectId(projectId);
    }
}

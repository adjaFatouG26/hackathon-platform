package com.hackathon.controller;

import com.hackathon.Service.EvaluationService;
import com.hackathon.Service.ProjectService;
import com.hackathon.entities.Evaluation;
import com.hackathon.entities.Project;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jury")
@RequiredArgsConstructor
public class JuryController {

    private final EvaluationService evaluationService;
    private final ProjectService projectService;

    @GetMapping("/projects")
    public List<Project> getProjects() {
        return projectService.getAllProjects();
    }

    @PostMapping("/evaluations")
    public Evaluation evaluate(@RequestBody Map<String, Object> body, Authentication authentication) {
        Integer projectId = (Integer) body.get("projectId");
        Integer score = (Integer) body.get("score");
        String comment = (String) body.get("comment");
        return evaluationService.evaluate(projectId, authentication.getName(), score, comment);
    }
}

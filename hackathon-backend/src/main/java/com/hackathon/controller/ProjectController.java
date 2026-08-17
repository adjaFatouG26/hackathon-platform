package com.hackathon.controller;

import com.hackathon.Service.ProjectService;
import com.hackathon.entities.Project;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @GetMapping
    public List<Project> getAllProjects() {
        return projectService.getAllProjects();
    }

    @PostMapping
    public Project submitProject(@RequestBody Project project, @RequestParam("teamId") Integer teamId) {
        return projectService.submitProject(project, teamId);
    }

    @PutMapping("/{id}")
    public Project updateProject(@PathVariable("id") Integer id, @RequestBody Project project) {
        return projectService.updateProject(id, project);
    }
}

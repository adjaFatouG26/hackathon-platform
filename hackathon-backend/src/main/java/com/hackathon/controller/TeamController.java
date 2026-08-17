package com.hackathon.controller;

import com.hackathon.Service.TeamService;
import com.hackathon.entities.Team;
import com.hackathon.entities.TeamMember;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teams")
@RequiredArgsConstructor
public class TeamController {

    private final TeamService teamService;

    @GetMapping
    public List<Team> getAllTeams() {
        return teamService.getAllTeams();
    }

    @PostMapping
    public Team createTeam(@RequestBody Map<String, String> body, Authentication authentication) {
        return teamService.createTeam(body.get("name"), authentication.getName());
    }

    @PostMapping("/{id}/join")
    public TeamMember joinTeam(@PathVariable("id") Integer id, Authentication authentication) {
        return teamService.joinTeam(id, authentication.getName());
    }

    @PostMapping("/{id}/leave")
    public void leaveTeam(@PathVariable("id") Integer id, Authentication authentication) {
        teamService.leaveTeam(id, authentication.getName());
    }

    @GetMapping("/{id}/members")
    public List<TeamMember> getMembers(@PathVariable("id") Integer id) {
        return teamService.getMembers(id);
    }
}

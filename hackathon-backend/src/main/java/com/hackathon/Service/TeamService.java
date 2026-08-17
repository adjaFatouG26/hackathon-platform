package com.hackathon.Service;

import com.hackathon.Repository.TeamMemberRepository;
import com.hackathon.Repository.TeamRepository;
import com.hackathon.Repository.UserRepository;
import com.hackathon.entities.Team;
import com.hackathon.entities.TeamMember;
import com.hackathon.entities.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final TeamMemberRepository teamMemberRepository;
    private final UserRepository userRepository;

    public Team createTeam(String name, String username) {
        User creator = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        Team team = new Team();
        team.setName(name);
        team.setCreatedBy(creator);
        team = teamRepository.save(team);

        // le createur rejoint automatiquement sa propre equipe
        joinTeam(team.getId(), username);
        return team;
    }

    public TeamMember joinTeam(Integer teamId, String username) {
        Team team = teamRepository.findById(teamId)
                .orElseThrow(() -> new RuntimeException("Equipe introuvable"));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        TeamMember member = new TeamMember();
        member.setTeam(team);
        member.setUser(user);
        return teamMemberRepository.save(member);
    }

    public void leaveTeam(Integer teamId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        List<TeamMember> members = teamMemberRepository.findByTeamId(teamId);
        members.stream()
                .filter(m -> m.getUser().getId().equals(user.getId()))
                .findFirst()
                .ifPresent(m -> teamMemberRepository.deleteById(m.getId()));
    }

    public List<TeamMember> getMembers(Integer teamId) {
        return teamMemberRepository.findByTeamId(teamId);
    }

    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }
}

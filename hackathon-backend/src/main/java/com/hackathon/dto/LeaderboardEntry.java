package com.hackathon.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LeaderboardEntry {
    private Integer teamId;
    private String teamName;
    private Double averageScore;
}

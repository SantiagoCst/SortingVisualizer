package project.backend.sortingvisualizer.dto;

import lombok.AllArgsConstructor;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.Getter;
import project.backend.sortingvisualizer.model.SortStep;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class SortResponse {
    private List<SortStep> steps;
    private int totalComparisions;
    private long timeMs;
    private String complexity;
}

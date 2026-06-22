package project.backend.sortingvisualizer.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class SortStep {
    private int[] array;
    private int comparingOne;
    private int comparingTwo;
    private boolean swapped;
}

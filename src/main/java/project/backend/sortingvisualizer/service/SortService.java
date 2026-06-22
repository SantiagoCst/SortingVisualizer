package project.backend.sortingvisualizer.service;

import org.springframework.stereotype.Service;
import project.backend.sortingvisualizer.algorithms.*;
import project.backend.sortingvisualizer.dto.*;
import project.backend.sortingvisualizer.model.SortStep;
import java.util.List;

@Service
public class SortService {

    public SortResponse sort(SortRequest request){
        String algorithm = request.getAlgorithm();
        int[] array = request.getArray();

        long startTime = System.nanoTime();
        List<SortStep> steps = runAlgorithm(algorithm, array);
        long endTime = System.nanoTime();

        long timeMs = (endTime - startTime) / 1_000_000;
        String complexity = resolveComplexity(algorithm);

        return new SortResponse(steps, steps.size(), timeMs, complexity);
    }

    private List<SortStep> runAlgorithm(String algorithm, int[] array){
        return switch (algorithm){
            case "bubble" -> new BubbleSort().sort(array);
            case "selection" -> new SelectionSort().sort(array);
            case "insertion" -> new InsertionSort().sort(array);
            case "merge" -> new MergeSort().sort(array);
            case "quick" -> new QuickSort().sort(array);
            default -> throw new IllegalArgumentException("Not supported Algorithm " + algorithm);
        };
    }

    private String resolveComplexity(String algorithm){
        return switch(algorithm){
            case "bubble", "selection", "insertion" -> "O(n²)";
            case "merge", "quick" -> "O(n log n)";
            default -> "Unknown";
        };
    }
}

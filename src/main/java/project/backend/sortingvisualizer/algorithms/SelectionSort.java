package project.backend.sortingvisualizer.algorithms;

import project.backend.sortingvisualizer.model.SortStep;

import java.util.ArrayList;
import java.util.List;

public class SelectionSort {
    public List<SortStep> sort(int[] array) {
        List<SortStep> steps = new ArrayList<>();
        int[] workingArray = array.clone();
        int length = workingArray.length;

        for (int i = 0; i < length - 1; i++) {
            int minIndex = i;
            for (int j = i + 1; j < length; j++) {
                steps.add(new SortStep(workingArray.clone(), minIndex, j, false));

                if (workingArray[j] < workingArray[minIndex]) {
                    minIndex = j;
                }
            }

            if (minIndex != i) {
                int temp = workingArray[i];
                workingArray[i] = workingArray[minIndex];
                workingArray[minIndex] = temp;
                steps.add(new SortStep(workingArray.clone(), i, minIndex, true));
            }
        }

        return steps;
    }
}

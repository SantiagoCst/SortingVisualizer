package project.backend.sortingvisualizer.algorithms;

import project.backend.sortingvisualizer.model.SortStep;

import java.util.ArrayList;
import java.util.List;

public class InsertionSort {

    public List<SortStep> sort(int[] array) {
        List<SortStep> steps = new ArrayList<>();
        int[] workingArray = array.clone();
        int length = workingArray.length;

        for (int i = 1; i < length; i++) {
            int current = workingArray[i];
            int j = i - 1;

            while (j >= 0 && workingArray[j] > current) {
                steps.add(new SortStep(workingArray.clone(), j, j + 1, false));

                workingArray[j + 1] = workingArray[j];
                j--;

                steps.add(new SortStep(workingArray.clone(), j + 1, j + 2, true));
            }

            workingArray[j + 1] = current;
        }

        return steps;
    }

}
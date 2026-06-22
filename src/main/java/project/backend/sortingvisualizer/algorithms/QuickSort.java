package project.backend.sortingvisualizer.algorithms;

import project.backend.sortingvisualizer.model.SortStep;

import java.util.ArrayList;
import java.util.List;

public class QuickSort {

    public List<SortStep> sort(int[] array) {
        List<SortStep> steps = new ArrayList<>();
        int[] workingArray = array.clone();

        quickSort(workingArray, 0, workingArray.length - 1, steps);

        return steps;
    }

    private void quickSort(int[] workingArray, int low, int high, List<SortStep> steps) {
        if (low < high) {
            int pivotIndex = partition(workingArray, low, high, steps);

            quickSort(workingArray, low, pivotIndex - 1, steps);
            quickSort(workingArray, pivotIndex + 1, high, steps);
        }
    }

    private int partition(int[] workingArray, int low, int high, List<SortStep> steps) {
        int pivot = workingArray[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            boolean swapped = false;

            if (workingArray[j] < pivot) {
                i++;
                int temp = workingArray[i];
                workingArray[i] = workingArray[j];
                workingArray[j] = temp;
                swapped = true;
            }

            steps.add(new SortStep(workingArray.clone(), j, high, swapped));
        }

        int temp = workingArray[i + 1];
        workingArray[i + 1] = workingArray[high];
        workingArray[high] = temp;
        steps.add(new SortStep(workingArray.clone(), i + 1, high, true));

        return i + 1;
    }

}
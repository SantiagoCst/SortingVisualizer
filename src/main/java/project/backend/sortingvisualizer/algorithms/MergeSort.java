package project.backend.sortingvisualizer.algorithms;

import project.backend.sortingvisualizer.model.SortStep;

import java.util.ArrayList;
import java.util.List;

public class MergeSort {

    public List<SortStep> sort(int[] array) {
        List<SortStep> steps = new ArrayList<>();
        int[] workingArray = array.clone();

        mergeSort(workingArray, 0, workingArray.length - 1, steps);

        return steps;
    }

    private void mergeSort(int[] workingArray, int left, int right, List<SortStep> steps) {
        if (left < right) {
            int middle = (left + right) / 2;

            mergeSort(workingArray, left, middle, steps);
            mergeSort(workingArray, middle + 1, right, steps);
            merge(workingArray, left, middle, right, steps);
        }
    }

    private void merge(int[] workingArray, int left, int middle, int right, List<SortStep> steps) {
        int[] leftArray = new int[middle - left + 1];
        int[] rightArray = new int[right - middle];

        System.arraycopy(workingArray, left, leftArray, 0, leftArray.length);
        System.arraycopy(workingArray, middle + 1, rightArray, 0, rightArray.length);

        int i = 0;
        int j = 0;
        int k = left;

        while (i < leftArray.length && j < rightArray.length) {
            boolean swapped = false;

            if (leftArray[i] <= rightArray[j]) {
                workingArray[k] = leftArray[i];
                i++;
            } else {
                workingArray[k] = rightArray[j];
                j++;
                swapped = true;
            }

            steps.add(new SortStep(workingArray.clone(), left + i, middle + 1 + j, swapped));
            k++;
        }

        while (i < leftArray.length) {
            workingArray[k] = leftArray[i];
            steps.add(new SortStep(workingArray.clone(), k, k, false));
            i++;
            k++;
        }

        while (j < rightArray.length) {
            workingArray[k] = rightArray[j];
            steps.add(new SortStep(workingArray.clone(), k, k, false));
            j++;
            k++;
        }
    }

}
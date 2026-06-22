package project.backend.sortingvisualizer.algorithms;

import project.backend.sortingvisualizer.model.SortStep;

import java.util.ArrayList;
import java.util.List;

public class BubbleSort {

    public List<SortStep> sort(int[] array){
        List<SortStep> steps = new ArrayList<>();
        int[] workingArray = array.clone();
        int length = workingArray.length;

        for (int i=0; i < length - 1; i++){
            for (int j = 0; j < length - i- 1; j++){
                boolean swapped = false;

                if (workingArray[j] > workingArray[j+1]){
                    int temp = workingArray[j];
                    workingArray[j] = workingArray[j+1];
                    workingArray[j+1] = temp;
                    swapped = true;
                }

                steps.add(new SortStep(workingArray.clone(), j, j+1, swapped));
            }
        }

        return steps;
    }
}

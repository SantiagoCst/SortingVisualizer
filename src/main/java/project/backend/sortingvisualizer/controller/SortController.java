package project.backend.sortingvisualizer.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import project.backend.sortingvisualizer.dto.*;
import project.backend.sortingvisualizer.service.SortService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class SortController {

    private final SortService sortService;

    public SortController(SortService sortService){
        this.sortService = sortService;
    }

    @PostMapping("/sort")
    public SortResponse sort(@RequestBody SortRequest request){
        return sortService.sort(request);
    }
}

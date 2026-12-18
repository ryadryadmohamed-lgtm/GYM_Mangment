package com.bua.gymmanagement.controller;

import com.bua.gymmanagement.model.Trainer;
import com.bua.gymmanagement.service.TrainerService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/trainers")
public class TrainerController {

    @Autowired
    private TrainerService trainerService;

    @PostMapping("/create")
    public ResponseEntity<Trainer> createTrainer(@RequestBody Trainer trainer) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(trainerService.createTrainer(trainer));
    }

    @GetMapping("/get-all-trainers")
    public List<Trainer> getAllTrainers() {
        return trainerService.getAllTrainers();
    }

    @GetMapping("/get-trainer-by-id/{id}")
    public Trainer getTrainerById(@PathVariable int id) {
        return trainerService.getTrainerById(id);
    }

    @GetMapping("/get-trainer")
    public Trainer getTrainer(@RequestParam int id) {
        return trainerService.getTrainerById(id);
    }

    @PutMapping("/update/{id}")
    public Trainer updateTrainer(
            @PathVariable int id, @RequestBody Trainer trainer) {
             return trainerService.updateTrainer(id, trainer);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable int id) {
        trainerService.deleteTrainer(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
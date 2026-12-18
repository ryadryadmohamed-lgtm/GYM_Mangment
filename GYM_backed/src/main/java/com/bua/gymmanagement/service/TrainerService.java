package com.bua.gymmanagement.service;

import com.bua.gymmanagement.model.Trainer;
import java.util.List;

public interface TrainerService {

    Trainer createTrainer(Trainer trainer);

    List<Trainer> getAllTrainers();

    Trainer getTrainerById(int id);

    Trainer updateTrainer(int id, Trainer trainer);

    void deleteTrainer(int id);
}
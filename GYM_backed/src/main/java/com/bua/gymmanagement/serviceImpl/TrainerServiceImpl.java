package com.bua.gymmanagement.serviceImpl;

import com.bua.gymmanagement.model.Member;
import com.bua.gymmanagement.model.Trainer;
import com.bua.gymmanagement.repository.MemberRepository;
import com.bua.gymmanagement.repository.TrainerRepository;
import com.bua.gymmanagement.service.TrainerService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainerServiceImpl implements TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    @Autowired
    private MemberRepository memberRepository;

    @Override
    public Trainer createTrainer(Trainer trainer) {
        return trainerRepository.save(trainer);
    }

    @Override
    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }

    @Override
    public Trainer getTrainerById(int id) {
        return trainerRepository.findById(id).orElse(null);
    }

    @Override
    public Trainer updateTrainer(int id, Trainer trainer) {

        Trainer oldTrainer = trainerRepository.findById(id).get();

        oldTrainer.setSpecialization(trainer.getSpecialization());
        oldTrainer.setPhone(trainer.getPhone());

        return trainerRepository.save(oldTrainer);
    }

    @Override
    public void deleteTrainer(int id) {

        Trainer trainer = trainerRepository.findById(id).get();

        List<Member> members = memberRepository.findByTrainerId(id);
        for (Member member : members) {
            member.setTrainerId(null);
        }
        memberRepository.saveAll(members);

        trainerRepository.delete(trainer);
    }
}

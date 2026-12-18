package com.bua.gymmanagement.serviceImpl;

import com.bua.gymmanagement.model.User;
import com.bua.gymmanagement.repository.MemberRepository;
import com.bua.gymmanagement.repository.TrainerRepository;
import com.bua.gymmanagement.repository.UserRepository;
import com.bua.gymmanagement.service.MemberService;
import com.bua.gymmanagement.service.TrainerService;
import com.bua.gymmanagement.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private TrainerRepository trainerRepository;

    @Autowired
    private MemberService memberService;

    @Autowired
    private TrainerService trainerService;

    @Override
    public User createUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(int id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public User updateUser(int id, User user) {

        User oldUser = userRepository.findById(id).get();

        oldUser.setFirstName(user.getFirstName());
        oldUser.setLastName(user.getLastName());
        oldUser.setEmail(user.getEmail());
        oldUser.setPassword(user.getPassword());
        oldUser.setRole(user.getRole());

        return userRepository.save(oldUser);
    }

    @Override
    public void deleteUser(int id) {

        User user = userRepository.findById(id).get();

        memberRepository.findByUserId(id)
                .ifPresent(member -> memberService.deleteMember(member.getId()));

        trainerRepository.findByUserId(id)
                .ifPresent(trainer -> trainerService.deleteTrainer(trainer.getId()));

        userRepository.delete(user);
    }
}

package com.bua.gymmanagement.repository;

import com.bua.gymmanagement.model.Member;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MemberRepository extends JpaRepository<Member, Integer> {

    Page<Member> findByTrainerId(int trainerId, Pageable pageable);

    List<Member> findByTrainerId(int trainerId);

    Optional<Member> findByUserId(int userId);
}

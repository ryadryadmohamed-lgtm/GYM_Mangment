package com.bua.gymmanagement.repository;

import com.bua.gymmanagement.model.Membership;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MembershipRepository extends JpaRepository<Membership, Integer> {

    Page<Membership> findByMemberId(int memberId, Pageable pageable);

    List<Membership> findByMemberId(int memberId);
}

package com.bua.gymmanagement.service;

import com.bua.gymmanagement.model.Membership;
import org.springframework.data.domain.Page;
import java.util.List;

public interface MembershipService {

    Membership createMembership(Membership membership);

    List<Membership> getAllMemberships();

    Membership getMembershipById(int id);

    Page<Membership> getMemberMemberships(int memberId, int pageNumber, int pageSize);

    Membership updateMembership(int id, Membership membership);

    void deleteMembership(int id);
}
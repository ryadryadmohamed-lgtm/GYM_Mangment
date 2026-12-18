package com.bua.gymmanagement.serviceImpl;

import com.bua.gymmanagement.model.Membership;
import com.bua.gymmanagement.repository.MembershipRepository;
import com.bua.gymmanagement.service.MembershipService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MembershipServiceImpl implements MembershipService {

    @Autowired
    private MembershipRepository membershipRepository;

    @Override
    public Membership createMembership(Membership membership) {
        return membershipRepository.save(membership);
    }

    @Override
    public List<Membership> getAllMemberships() {
        return membershipRepository.findAll();
    }

    @Override
    public Membership getMembershipById(int id) {
        return membershipRepository.findById(id).orElse(null);
    }

    @Override
    public Page<Membership> getMemberMemberships(int memberId, int pageNumber, int pageSize) {

        PageRequest pageRequest = PageRequest.of(pageNumber, pageSize);

        return membershipRepository.findByMemberId(memberId, pageRequest);
    }

    @Override
    public Membership updateMembership(int id, Membership membership) {

        Membership oldMembership = membershipRepository.findById(id).get();

        oldMembership.setMembershipType(membership.getMembershipType());
        oldMembership.setPrice(membership.getPrice());
        oldMembership.setStartDate(membership.getStartDate());
        oldMembership.setEndDate(membership.getEndDate());
        oldMembership.setStatus(membership.getStatus());

        return membershipRepository.save(oldMembership);
    }

    @Override
    public void deleteMembership(int id) {
        Membership membership = membershipRepository.findById(id).get();
        membershipRepository.delete(membership);
    }
}

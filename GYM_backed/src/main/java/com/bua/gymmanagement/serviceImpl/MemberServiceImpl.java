package com.bua.gymmanagement.serviceImpl;

import com.bua.gymmanagement.model.Member;
import com.bua.gymmanagement.repository.MemberRepository;
import com.bua.gymmanagement.repository.MembershipRepository;
import com.bua.gymmanagement.service.MemberService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MemberServiceImpl implements MemberService {

    @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private MembershipRepository membershipRepository;

    @Override
    public Member createMember(Member member) {
        return memberRepository.save(member);
    }

    @Override
    public List<Member> getMembers() {
        return memberRepository.findAll();
    }

    @Override
    public Member getMemberById(int id) {
        return memberRepository.findById(id).orElse(null);
    }

    @Override
    public Page<Member> getTrainerMembers(int trainerId, int pageNumber, int pageSize) {

        PageRequest pageRequest = PageRequest.of(pageNumber, pageSize);

        return memberRepository.findByTrainerId(trainerId, pageRequest);
    }

    @Override
    public Member updateMember(int id, Member member) {

        Member oldMember = memberRepository.findById(id).get();

        oldMember.setPhone(member.getPhone());
        oldMember.setAddress(member.getAddress());
        oldMember.setDateOfBirth(member.getDateOfBirth());
        oldMember.setTrainerId(member.getTrainerId());

        return memberRepository.save(oldMember);
    }

    @Override
    public void deleteMember(int id) {

        Member member = memberRepository.findById(id).get();

        membershipRepository.deleteAll(membershipRepository.findByMemberId(id));

        memberRepository.delete(member);
    }
}

package com.bua.gymmanagement.service;

import com.bua.gymmanagement.model.Member;
import org.springframework.data.domain.Page;
import java.util.List;

public interface MemberService {

    Member createMember(Member member);

    List<Member> getMembers();

    Member getMemberById(int id);

    Page<Member> getTrainerMembers(int trainerId, int pageNumber, int pageSize);

    Member updateMember(int id, Member member);

    void deleteMember(int id);
}
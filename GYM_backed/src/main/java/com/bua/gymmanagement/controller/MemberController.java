package com.bua.gymmanagement.controller;

import com.bua.gymmanagement.model.Member;
import com.bua.gymmanagement.service.MemberService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/members")
public class MemberController {

    @Autowired
    private MemberService memberService;

    @PostMapping("/create")
    public Member createMember(@RequestBody Member member) {
        return memberService.createMember(member);
    }

    @GetMapping("/get-all-members")
    public List<Member> getMembers() {
        return memberService.getMembers();
    }

    @GetMapping("/get-member-by-id/{id}")
    public Member getMemberById(@PathVariable int id) {
        return memberService.getMemberById(id);
    }

    @GetMapping("/get-trainer-members/{trainerId}")
    public Page<Member> getTrainerMembers(
            @PathVariable int trainerId,
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "6") int pageSize) {
            return memberService.getTrainerMembers(trainerId, pageNumber, pageSize);
    }

    @PutMapping("/update/{id}")
    public Member updateMember(
            @PathVariable int id,
            @RequestBody Member member) {
            return memberService.updateMember(id, member);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteMember(@PathVariable int id) {
        memberService.deleteMember(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
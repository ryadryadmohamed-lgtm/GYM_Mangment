package com.bua.gymmanagement.controller;

import com.bua.gymmanagement.model.Membership;
import com.bua.gymmanagement.service.MembershipService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/memberships")
public class MembershipController {

    @Autowired
    private MembershipService membershipService;

    @PostMapping
    public ResponseEntity<Membership> createMembership(@RequestBody Membership membership) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(membershipService.createMembership(membership));
    }

    @GetMapping("/get-all-memberships")
    public List<Membership> getAllMemberships() {
        return membershipService.getAllMemberships();
    }

    @GetMapping("/get-membership-by-id/{id}")
    public Membership getMembershipById(@PathVariable int id) {
        return membershipService.getMembershipById(id);
    }

    @GetMapping("/get-member-memberships/{memberId}")
    public Page<Membership> getMemberMemberships(
            @PathVariable int memberId,
            @RequestParam(defaultValue = "1") int pageNumber,
            @RequestParam(defaultValue = "3") int pageSize) {
            return membershipService.getMemberMemberships(memberId, pageNumber, pageSize);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteMembership(@PathVariable int id) {
        membershipService.deleteMembership(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }


    @PutMapping("/update/{id}")
    public Membership updateMembership(
            @PathVariable int id,
            @RequestBody Membership membership) {
        return membershipService.updateMembership(id, membership);
    }

}
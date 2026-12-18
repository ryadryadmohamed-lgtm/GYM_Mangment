package com.bua.gymmanagement.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "memberships")
@Getter
@Setter
public class Membership {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String membershipType;

    private double price;

    private LocalDate startDate;

    private LocalDate endDate;

    private String status;

    @Column(name = "member_id")
    private int memberId;
}

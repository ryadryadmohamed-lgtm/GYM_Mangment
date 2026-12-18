package com.bua.gymmanagement.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "members")
@Getter
@Setter
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String phone;

    private String address;

    private LocalDate dateOfBirth;

    @Column(name = "user_id")
    private int userId;

    @Column(name = "trainer_id")
    private Integer trainerId;
}

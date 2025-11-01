package com.javafest.userregistration.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "therapists")
public class Therapist {

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "appUser_id", referencedColumnName = "id")
    private AppUser appUser;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String bio;
    private String expertise;
    private String currentHospital;
    private String place;
    private Long onlineFee;
    private Long offlineFee;
    @Column(nullable = false)
    private String degrees;

    @Column(nullable = false)
    private String registrationNumber;

    private Double rating;

    private Boolean verify = false;

}

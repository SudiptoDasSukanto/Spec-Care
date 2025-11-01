package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReturnAllTherapistDTO {
    private Long id;
    private String name; // Combination of first and last name
    private String dp;
    private String bio;
    private String registrationNumber;
    private String degrees;
    private String phoneNumber;
    private String HospitalName;
    private Double rating;
    private boolean verify;
}

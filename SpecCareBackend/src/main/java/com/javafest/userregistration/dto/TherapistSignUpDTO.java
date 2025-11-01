package com.javafest.userregistration.dto;

import com.javafest.userregistration.entity.AppUser;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TherapistSignUpDTO {
    private AppUser appUser;
    private String bio;
    private String currentHospital;
    private String expertise;
    private String place;
    private String degrees;
    private Long onlineFee;
    private Long offlineFee;
    private String registrationNumber;

}

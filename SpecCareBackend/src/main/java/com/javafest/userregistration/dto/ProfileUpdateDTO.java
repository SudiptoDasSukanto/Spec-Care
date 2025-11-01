package com.javafest.userregistration.dto;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Therapist;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProfileUpdateDTO {
    private AppUser appUser;
    private Therapist therapist;
}

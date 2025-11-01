package com.javafest.userregistration.dto;

import com.javafest.userregistration.entity.AppUser;
import lombok.Data;

@Data
public class JwtAuthenticationResponse {
    private AppUser appUser;
    private String token;
    private String refreshToken;
}

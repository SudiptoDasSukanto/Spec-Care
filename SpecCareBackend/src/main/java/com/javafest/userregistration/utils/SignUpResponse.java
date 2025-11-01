package com.javafest.userregistration.utils;

import com.javafest.userregistration.entity.AppUser;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SignUpResponse {
    private AppUser appUser;
    private ApiResponse apiResponse;
    private Integer statusCodeValue;
    private String statusCode;
}

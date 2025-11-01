package com.javafest.userregistration.dto;

import lombok.Data;

@Data
public class UserSignUpDTO {
    private String firstName;
    private String LastName;
    private String email;
    private String password;
    private String dp;
    private String contactNo;
}

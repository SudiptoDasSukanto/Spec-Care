package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChangePasswordDTO {
    private String email;
    private String oldPassword;
    private String newPassword;
    private String confirmPassword;


    public boolean passwordsMatch() {
        return newPassword != null && newPassword.equals(confirmPassword);
    }

}

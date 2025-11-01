package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.ChangePasswordDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.OtpToken;
import com.javafest.userregistration.repository.OtpTokenRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import jakarta.mail.MessagingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Optional;

@Service
public class ForgetPasswordService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @Autowired
    private OtpTokenRepository otpTokenRepository;

    public ApiResponse changePassword(ChangePasswordDTO changePasswordDTO) throws MessagingException, IOException {
        if (!changePasswordDTO.passwordsMatch()) {
            return ApiResponse.create("Error", "Passwords do not match", 400, "BAD_REQUEST");
        }

        Optional<OtpToken> otpTokenOptional = otpTokenRepository.findByEmail(changePasswordDTO.getEmail());

        if (otpTokenOptional.isEmpty()) {
            return ApiResponse.create("Error", "OTP not found for this email", 404, "NOT_FOUND");
        }

        OtpToken otpToken = otpTokenOptional.get();

        if (!otpToken.isUsed()) {
            return ApiResponse.create("Error", "OTP has not been used. You are not authorized to change the password", 403, "FORBIDDEN");
        }

        Optional<AppUser> appUserOptional = userRepository.findByEmail(changePasswordDTO.getEmail());

        if (appUserOptional.isEmpty()) {
            return ApiResponse.create("Error", "User not found", 404, "NOT_FOUND");
        }

        AppUser appUser = appUserOptional.get();

        // Update the user's password
        appUser.setPassword(passwordEncoder.encode(changePasswordDTO.getNewPassword()));
        userRepository.save(appUser);

        // Send confirmation email
        String subject = "Password Updated";
        String des = "<p>Your password has been successfully updated.</p>";
        emailService.sendHtmlEmail(changePasswordDTO.getEmail(), subject, appUser.getFirstName(), des);

        return ApiResponse.create("Success", "Password updated successfully", 200, "OK");
    }
}

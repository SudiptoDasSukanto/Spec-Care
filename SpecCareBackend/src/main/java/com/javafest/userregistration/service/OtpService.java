package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.OtpToken;
import com.javafest.userregistration.repository.OtpTokenRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import jakarta.mail.MessagingException;
import org.apache.commons.lang3.RandomStringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class OtpService {

    @Autowired
    private OtpTokenRepository otpTokenRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private UserRepository userRepository;

    public ApiResponse sendOtp(String email) throws MessagingException, IOException {

        Optional<AppUser> appUser = userRepository.findByEmail(email);

        if(appUser.get()==null){
            return ApiResponse.create("Not Found", "User doesn't exist", HttpStatus.NOT_FOUND.value(), HttpStatus.NOT_FOUND.toString());

        }
        // Generate random 6-digit OTP
        String otp = RandomStringUtils.randomNumeric(6);

        Optional<OtpToken> existingOtpToken = otpTokenRepository.findByEmail(email);

        OtpToken otpToken;
        if (existingOtpToken.isPresent()) {
            // Update the existing OTP token
            otpToken = existingOtpToken.get();
            otpToken.setOtp(otp);
            otpToken.setExpirationTime(LocalDateTime.now().plusMinutes(10));  // OTP expires in 10 minutes
            otpToken.setUsed(false);  // Reset used flag to false
        } else {
            // Create a new OTP token if none exists
            otpToken = new OtpToken();
            otpToken.setEmail(email);
            otpToken.setOtp(otp);
            otpToken.setExpirationTime(LocalDateTime.now().plusMinutes(10));  // OTP expires in 10 minutes
            otpToken.setUsed(false);
        }
        otpTokenRepository.save(otpToken);

        // Send OTP email
        String subject = "Your OTP Code";
        String des = "<p>Your OTP for resetting the password is: <strong>" + otp + "</strong></p>" +
                "<p>This OTP is valid for 10 minutes.</p>";
        emailService.sendHtmlEmail(email, subject, "User", des);

        return ApiResponse.create("Success", "OTP sent successfully", 200, "OK");
    }

    public ApiResponse verifyOtp(String email, String otp) {
        Optional<OtpToken> otpTokenOptional = otpTokenRepository.findByEmailAndOtpAndUsedFalse(email, otp);

        if (otpTokenOptional.isEmpty()) {
            return ApiResponse.create("Error", "Invalid or expired OTP", 400, "BAD_REQUEST");
        }

        OtpToken otpToken = otpTokenOptional.get();

        if (otpToken.getExpirationTime().isBefore(LocalDateTime.now())) {
            return ApiResponse.create("Error", "OTP has expired", 400, "BAD_REQUEST");
        }

        // Mark OTP as used
        otpToken.setUsed(true);
        otpTokenRepository.save(otpToken);

        return ApiResponse.create("Success", "OTP verified successfully", 200, "OK");
    }
}

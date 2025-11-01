package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.OtpToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OtpTokenRepository extends JpaRepository<OtpToken, Long> {
    Optional<OtpToken> findByEmailAndOtpAndUsedFalse(String email, String otp);
    Optional<OtpToken> findByEmail(String email);
}

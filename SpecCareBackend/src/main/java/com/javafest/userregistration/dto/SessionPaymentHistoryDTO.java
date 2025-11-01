package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class SessionPaymentHistoryDTO {
    private Long id;
    private String transactionId;
    private String status;
    private String therapistName; // Name of the session
    private Long amount;
    private LocalDateTime paymentTime;
    private boolean reviewDone;
}


package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class EventPaymentHistoryDTO {
    private Long id;
    private String transactionId;
    private String status;
    private String eventName; // Name of the event
    private Double amount;
    private LocalDateTime paymentTime;
}

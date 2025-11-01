package com.javafest.userregistration.utils;

import com.javafest.userregistration.dto.EventPaymentHistoryDTO;
import com.javafest.userregistration.dto.SessionPaymentHistoryDTO;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public  class PaymentHistoryResponse {
    private List<SessionPaymentHistoryDTO> sessionPayments;
    private List<EventPaymentHistoryDTO> eventPayments;
}
package com.javafest.userregistration.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class RecommendationRequestDTO {
    private String patientCondition;
    private String location;
    private Long therapistFee;
    private String expertise;
}

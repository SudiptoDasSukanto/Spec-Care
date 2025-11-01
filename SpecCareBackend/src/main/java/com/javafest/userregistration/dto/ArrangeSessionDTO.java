package com.javafest.userregistration.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@NoArgsConstructor
public class ArrangeSessionDTO {
    private Long id;
    private Long patientId;
    private Long therapistId;
    private LocalDate sessionDate;
    private LocalTime startTime;
    private LocalTime endTime;
    private String mode;


    private String patientCondition;
    private String location;
    private LocalDateTime sessionDateTime;

    private  String feedback;
    private Long rating;
    private String sessionStatus;
}

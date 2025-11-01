package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TherapistAvailabilityDTO {
    private LocalDate date;
    private LocalTime startTime;
    private LocalTime endTime;
}

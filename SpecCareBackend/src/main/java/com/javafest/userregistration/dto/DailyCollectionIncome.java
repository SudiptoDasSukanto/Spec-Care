package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DailyCollectionIncome {
    private LocalDate date;
    private double totalIncome;

    public DailyCollectionIncome(String date, double totalIncome) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        this.date = LocalDate.parse(date, formatter);  // Convert String to LocalDate
        this.totalIncome = totalIncome;
    }
}

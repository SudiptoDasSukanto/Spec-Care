package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class DailyLoginCount {
    private LocalDate date;
    private long uniqueLogins;


    public DailyLoginCount(String date, long uniqueLogins) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        this.date = LocalDate.parse(date, formatter);  // Convert String to LocalDate
        this.uniqueLogins = uniqueLogins;
    }
}

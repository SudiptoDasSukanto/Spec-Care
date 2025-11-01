package com.javafest.userregistration.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReviewDTO {
    private Double rating;
    private String comment;
    private Long paymentTransactionId;

    private String reviewerName;
    private String reviewerPic;
    private LocalDateTime created_at;
    private Long reviewerID;
}

package com.javafest.userregistration.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatBotMessageDTO {

    private String question;
    private String answer;
    private Long userId;  // User ID for the associated user
    private LocalDateTime timestamp;

    // Getters and Setters
    // Constructor
}

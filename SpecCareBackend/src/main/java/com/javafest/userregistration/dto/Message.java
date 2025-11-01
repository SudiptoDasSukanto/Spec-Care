package com.javafest.userregistration.dto;


import com.javafest.userregistration.enums.Status;
import lombok.*;

import java.time.LocalDateTime;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class Message {
    private Long id;
    private Long senderId;

    private Long receiverId;

    private String message;


    private Status status;
    private String types;

    private LocalDateTime timestamp;
    private String senderName;
    private String senderProfilePicture;

    private String recipientName;

    private String recipientProfilePicture;

}
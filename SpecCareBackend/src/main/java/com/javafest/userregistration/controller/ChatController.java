package com.javafest.userregistration.controller;


import com.javafest.userregistration.dto.Message;
import com.javafest.userregistration.entity.ChatMessage;
import com.javafest.userregistration.service.ChatService;
import com.javafest.userregistration.utils.ApiResponse;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;

import org.springframework.messaging.handler.annotation.SendTo;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@AllArgsConstructor
public class ChatController {

    private SimpMessagingTemplate simpMessagingTemplate;

    @Autowired
    private ChatService chatService;


    @MessageMapping("/message")
    @SendTo("/chatroom/public")
    public Message receiveMessage(@RequestBody Message message) throws InterruptedException {
        System.out.println(message);
        return message;
    }

    @MessageMapping("/private-message")
    public Message privateMessage(@RequestBody Message message){
        ChatMessage savedMessage = chatService.saveMessage(message.getSenderId(), message.getReceiverId(), message.getMessage());

        simpMessagingTemplate.convertAndSendToUser(message.getReceiverId().toString(),"/private",message);
        return message;
    }

    @GetMapping("auth/chatList/{userId}")
    public ResponseEntity<?> getChatList(@PathVariable Long userId) {
        try {
            return chatService.getChatList(userId);
        } catch (Exception e) {
            // Optional: Handle any unexpected errors
            Integer statusCodeValue = HttpStatus.INTERNAL_SERVER_ERROR.value();
            String statusCode = HttpStatus.INTERNAL_SERVER_ERROR.toString();
            ApiResponse response = ApiResponse.create("error", "An unexpected error occurred", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/auth/chatHistory/{userId}/{otherUserId}")
    public ResponseEntity<?> getChatHistory(
            @PathVariable Long userId,
            @PathVariable Long otherUserId,
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        try {
            return chatService.getChatHistory(userId, otherUserId, pageable);
        } catch (Exception e) {
            // Optional: Handle any unexpected errors
            Integer statusCodeValue = HttpStatus.INTERNAL_SERVER_ERROR.value();
            String statusCode = HttpStatus.INTERNAL_SERVER_ERROR.toString();
            ApiResponse response = ApiResponse.create("error", "An unexpected error occurred", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/auth/deleteMessage/{id}")
    public ResponseEntity<?> deleteMessage(@PathVariable Long id){
        try {
            return chatService.deleteMessage(id);
        } catch (Exception e) {
            // Optional: Handle any unexpected errors
            Integer statusCodeValue = HttpStatus.INTERNAL_SERVER_ERROR.value();
            String statusCode = HttpStatus.INTERNAL_SERVER_ERROR.toString();
            ApiResponse response = ApiResponse.create("error", "An unexpected error occurred", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

}
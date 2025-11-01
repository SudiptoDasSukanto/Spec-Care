package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.ChatListDTO;
import com.javafest.userregistration.dto.Message;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.ChatMessage;
import com.javafest.userregistration.repository.ChatMessageRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import org.apache.catalina.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ChatService {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private UserRepository userRepository;

    public ChatMessage saveFirstMessage(Long senderId, Long recipientId, String content) {
        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setSenderId(senderId);
        chatMessage.setRecipientId(recipientId);
        chatMessage.setContent(content);
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessage.setTypes("SYSTEM");
        return chatMessageRepository.save(chatMessage);
    }

    public ChatMessage saveMessage(Long senderId, Long recipientId, String content) {
        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setSenderId(senderId);
        chatMessage.setRecipientId(recipientId);
        chatMessage.setContent(content);
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessage.setTypes("REGULAR");
        return chatMessageRepository.save(chatMessage);
    }

    public ResponseEntity<?> deleteMessage(Long id) {
        Optional<ChatMessage> chatMessage = chatMessageRepository.findById(id);

        if (chatMessage.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            ApiResponse response = ApiResponse.create("error", "No chats found for this user", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
        ChatMessage chatMessage1 = chatMessage.get();
        chatMessage1.setTypes("DELETED");

        return ResponseEntity.ok(chatMessageRepository.save(chatMessage1));
    }


    public ResponseEntity<?> getChatList(Long userId) {
        List<ChatMessage> chatMessages = chatMessageRepository.findChatListByUserId(userId);

        if (chatMessages.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            ApiResponse response = ApiResponse.create("error", "No chats found for this user", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }

        List<ChatListDTO> chatList = new ArrayList<>();
        for (ChatMessage message : chatMessages) {
            Long otherUserId = message.getSenderId().equals(userId) ? message.getRecipientId() : message.getSenderId();
            AppUser otherUser = userRepository.findById(otherUserId).orElseThrow();

            ChatListDTO dto = new ChatListDTO();
            dto.setUserId(otherUser.getId());
            dto.setName(otherUser.getFirstName() + " " + otherUser.getLastName());
            dto.setProfilePicture(otherUser.getDp());
            dto.setLastMessage(message.getContent());
            dto.setTimestamp(message.getTimestamp());

            chatList.add(dto);
        }
        return ResponseEntity.ok(chatList);
    }


    public ResponseEntity<?> getChatHistory(Long userId, Long otherUserId, Pageable pageable) {
        Page<ChatMessage> pagedChatMessages = chatMessageRepository.findChatHistoryBetweenUsersPaginated(userId, otherUserId, pageable);

        if (pagedChatMessages.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Empty", "No chat history found between these users", HttpStatus.NO_CONTENT.value(), HttpStatus.NO_CONTENT.toString()), HttpStatus.NO_CONTENT);
        }

        // Map the ChatMessage entities to Message DTOs
        Page<Message> messageDTOs = pagedChatMessages.map(chatMessage -> {
            Message messageDTO = new Message();
            messageDTO.setId(chatMessage.getId());
            messageDTO.setSenderId(chatMessage.getSenderId());
            messageDTO.setReceiverId(chatMessage.getRecipientId());
            messageDTO.setMessage(chatMessage.getContent());
            messageDTO.setTimestamp(chatMessage.getTimestamp());
            messageDTO.setTypes(chatMessage.getTypes());

            // Retrieve sender details
            AppUser sender = userRepository.findById(chatMessage.getSenderId()).orElseThrow();
            messageDTO.setSenderName(sender.getFirstName() + " " + sender.getLastName());
            messageDTO.setSenderProfilePicture(sender.getDp());

            // Retrieve recipient details
            AppUser recipient = userRepository.findById(chatMessage.getRecipientId()).orElseThrow();
            messageDTO.setRecipientName(recipient.getFirstName() + " " + recipient.getLastName());
            messageDTO.setRecipientProfilePicture(recipient.getDp());

            return messageDTO;
        });

        return new ResponseEntity<>(messageDTOs, HttpStatus.OK);
    }




}

package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.ChatBotMessageDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.ChatBotMessage;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.service.ChatBotMessageService;
import com.javafest.userregistration.utils.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class ChatBotMessageController {

    @Autowired
    private ChatBotMessageService chatBotMessageService;

    @Autowired
    private UserRepository userRepository;

    // GET API to retrieve chat history with pagination
    @GetMapping("/chatBotHistory/{userId}")
    public ResponseEntity<?> getChatBotHistory(
            @PathVariable Long userId,
            @PageableDefault(size = 10, page = 0, sort = "timestamp", direction = Sort.Direction.DESC) Pageable pageable) {
        try {
            Page<ChatBotMessage> chatBotHistory = chatBotMessageService.getChatBotHistory(userId, pageable);

            if (chatBotHistory.isEmpty()) {
                return ResponseEntity.noContent().build(); // Return 204 No Content if no messages
            }

            // Convert ChatBotMessage entities to ChatBotMessageDTO
            Page<ChatBotMessageDTO> chatBotMessageDTOs = chatBotHistory.map(this::convertToDTO);
            List<Map<String, Object>> outputData = new ArrayList<>();


            for (ChatBotMessageDTO entry : chatBotMessageDTOs.getContent()) {
                // Extract fields
                String question = entry.getQuestion();
                String answer = entry.getAnswer();
                Long userId1 = entry.getUserId();
                LocalDateTime timestamp = entry.getTimestamp();

                // Create a map for the question
                Map<String, Object> questionMap = new HashMap<>();
                questionMap.put("message", question);
                questionMap.put("userId", userId1);
                questionMap.put("timestamp", timestamp);

                // Create a map for the answer with userId incremented by 1
                Map<String, Object> answerMap = new HashMap<>();
                answerMap.put("message", answer);
                answerMap.put("userId", 0);
                answerMap.put("timestamp", timestamp);

                // Add the question and answer maps to the output list
                outputData.add(answerMap);
                outputData.add(questionMap);

            }
            Page<Map<String, Object>> paginatedOutputData = createPaginatedResponse(outputData, pageable, chatBotHistory.getTotalElements());


            // Return the formatted question-answer pairs as a response entity
            return ResponseEntity.ok(paginatedOutputData);
        } catch (Exception e) {
            Integer statusCodeValue = HttpStatus.INTERNAL_SERVER_ERROR.value();
            String statusCode = HttpStatus.INTERNAL_SERVER_ERROR.toString();
            ApiResponse response = ApiResponse.create("error", "An unexpected error occurred", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // POST API to save a new chatbot message
    @PostMapping("/saveMessage")
    public ResponseEntity<?> saveChatBotMessage(@RequestBody ChatBotMessageDTO chatBotMessageDTO) {
        try {
            ChatBotMessage chatBotMessage = new ChatBotMessage();
            chatBotMessage.setQuestion(chatBotMessageDTO.getQuestion());
            chatBotMessage.setAnswer(chatBotMessageDTO.getAnswer());

            // Fetch and set the user
            AppUser user = userRepository.findById(chatBotMessageDTO.getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));
            chatBotMessage.setUser(user);

            chatBotMessage.setTimestamp(LocalDateTime.now()); // Set the current timestamp

            // Save the message
            chatBotMessage = chatBotMessageService.saveChatBotMessage(chatBotMessage);

            return ResponseEntity.ok(convertToDTO(chatBotMessage));
        } catch (Exception e) {
            Integer statusCodeValue = HttpStatus.INTERNAL_SERVER_ERROR.value();
            String statusCode = HttpStatus.INTERNAL_SERVER_ERROR.toString();
            ApiResponse response = ApiResponse.create("error", "An unexpected error occurred", statusCodeValue, statusCode);
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // Helper method to convert entity to DTO
    private ChatBotMessageDTO convertToDTO(ChatBotMessage chatBotMessage) {
        ChatBotMessageDTO dto = new ChatBotMessageDTO();
        dto.setQuestion(chatBotMessage.getQuestion());
        dto.setAnswer(chatBotMessage.getAnswer());
        dto.setUserId(chatBotMessage.getUser().getId());
        dto.setTimestamp(chatBotMessage.getTimestamp());
        return dto;
    }

    private Page<Map<String, Object>> createPaginatedResponse(List<Map<String, Object>> outputData, Pageable pageable, long totalElements) {
        int start = Math.min((int) pageable.getOffset(), outputData.size());
        int end = Math.min((start + pageable.getPageSize()), outputData.size());

        List<Map<String, Object>> subList = outputData.subList(start, end);

        return new PageImpl<>(subList, pageable, totalElements);
    }
}

package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.ChatBotMessage;
import com.javafest.userregistration.repository.ChatBotMessageRepository;
import com.javafest.userregistration.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ChatBotMessageService {

    @Autowired
    private ChatBotMessageRepository chatBotMessageRepository;

    @Autowired
    private UserRepository appUserRepository;

    public Page<ChatBotMessage> getChatBotHistory(Long userId, Pageable pageable) {
        AppUser user = appUserRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return chatBotMessageRepository.findAllByUserOrderByTimestampDesc(user, pageable);
    }

    public ChatBotMessage saveChatBotMessage(ChatBotMessage chatBotMessage) {
        return chatBotMessageRepository.save(chatBotMessage);
    }
}


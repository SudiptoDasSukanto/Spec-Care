package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.ChatBotMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatBotMessageRepository extends JpaRepository<ChatBotMessage, Long> {

    Page<ChatBotMessage> findAllByUserOrderByTimestampDesc(AppUser user, Pageable pageable);
}

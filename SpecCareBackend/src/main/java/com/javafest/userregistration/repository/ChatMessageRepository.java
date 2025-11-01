package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.ChatMessage;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findBySenderIdAndRecipientId(Long senderId, Long recipientId);


    @Query("SELECT cm FROM ChatMessage cm WHERE (cm.senderId = :userId OR cm.recipientId = :userId) " +
            "AND cm.timestamp = (SELECT MAX(cm2.timestamp) FROM ChatMessage cm2 " +
            "WHERE (cm2.senderId = cm.senderId AND cm2.recipientId = cm.recipientId) " +
            "OR (cm2.senderId = cm.recipientId AND cm2.recipientId = cm.senderId)) " +
            "ORDER BY cm.timestamp DESC")
    List<ChatMessage> findChatListByUserId(@Param("userId") Long userId);

    @Query("SELECT c FROM ChatMessage c WHERE " +
            "(c.senderId = :userId AND c.recipientId = :otherUserId) OR " +
            "(c.senderId = :otherUserId AND c.recipientId = :userId) " +
            "ORDER BY c.timestamp DESC")
    Page<ChatMessage> findChatHistoryBetweenUsersPaginated(@Param("userId") Long userId,
                                                           @Param("otherUserId") Long otherUserId,
                                                           Pageable pageable);

}

package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.Comment;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    // Custom queries can be added here if needed
    List<Comment> findByBlog_Id(Long blogId);

    @Modifying
    @Transactional
    void deleteByBlog_Id(Long blogId);
}

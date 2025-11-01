package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.Blog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlogRepository extends JpaRepository<Blog, Long> {
    Page<Blog> findAll(Pageable pageable);
    Page<Blog> findByTypes(String types, Pageable pageable);

    Page<Blog> findByAppUserId(Long appUserId, Pageable pageable);


    @Query("SELECT b FROM Blog b WHERE " +
            "(:types IS NULL OR LOWER(b.types) LIKE LOWER(CONCAT('%', :types, '%'))) AND " +
            "(:title IS NULL OR LOWER(b.title) LIKE LOWER(CONCAT('%', :title, '%')))")
    Page<Blog> findByTypeAndTitle(@Param("types") String types, @Param("title") String title, Pageable pageable);


    @Query("SELECT b FROM Blog b WHERE " +
            "(:types IS NULL OR LOWER(b.types) LIKE LOWER(CONCAT('%', :types, '%'))) AND " +
            "(:title IS NULL OR LOWER(b.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND " +
            "b.publish = true")
    Page<Blog> findPublishedByTypeAndTitle(@Param("types") String types, @Param("title") String title, Pageable pageable);

 }



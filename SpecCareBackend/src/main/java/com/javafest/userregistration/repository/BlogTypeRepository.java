package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.BlogType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BlogTypeRepository extends JpaRepository<BlogType, Long> {
}

package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin, Long> {
}

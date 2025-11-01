package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.enums.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<AppUser, Long> {

    Optional<AppUser> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<AppUser> findAll(Pageable pageable);

    @Query("SELECT u FROM AppUser u WHERE " +
            "(:name IS NULL OR " +
            "LOWER(CONCAT(u.firstName, ' ', u.lastName)) LIKE LOWER(CONCAT('%', :name, '%')) OR " + // Handle full name search
            "LOWER(u.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR " +
            "LOWER(u.lastName) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
            "(:role IS NULL OR u.role = :role)")

    Page<AppUser> findAllByNameAndRole(@Param("name") String name, @Param("role") Role role, Pageable pageable);
}

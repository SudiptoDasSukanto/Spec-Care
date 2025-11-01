package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.Therapist;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface TherapistRepository extends JpaRepository<Therapist, Long> {
    Optional<Therapist> findByAppUser_Id(Long appUser_id);
    Page<Therapist> findAll(Pageable pageable); // For pagination
    Optional<Therapist> findById(Long id); // For finding by ID

    @Query("SELECT t FROM Therapist t WHERE " +
            "(:name IS NULL OR " +
            "LOWER(CONCAT(t.appUser.firstName, ' ', t.appUser.lastName)) LIKE LOWER(CONCAT('%', :name, '%')) OR " + // Full name
            "LOWER(t.appUser.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR " + // First name
            "LOWER(t.appUser.lastName) LIKE LOWER(CONCAT('%', :name, '%'))) AND " + // Last name
            "(:degreesList IS NULL OR t.degrees IN :degreesList)")  // Degree search
    Page<Therapist> findAllByNameAndDegrees(
            @Param("name") String name,
            @Param("degreesList") List<String> degreesList,
            Pageable pageable);

}

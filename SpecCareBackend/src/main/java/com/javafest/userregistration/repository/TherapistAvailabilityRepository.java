package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.TherapistAvailability;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface TherapistAvailabilityRepository extends JpaRepository<TherapistAvailability, Long> {

    Optional<TherapistAvailability> findByTherapistIdAndDate(Long therapistId, LocalDate date);

    void deleteByTherapistId(Long therapistId);
}

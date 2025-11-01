package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface SessionRepository extends JpaRepository<Session, Long> {
    // Add custom query methods if needed

    List<Session> findByTherapistIdAndSessionDateTimeBetween(Long therapistId, LocalDateTime startDateTime, LocalDateTime endDateTime);

    List<Session> findByTherapistIdAndDate(Long therapistId, LocalDate date);

    @Query("SELECT COALESCE(SUM(s.therapistFee), 0) FROM Session s WHERE s.therapist.appUser.id = :appUserId AND s.sessionStatus = 'Completed'")
    Long getTotalIncomeByAppUserId(@Param("appUserId") Long appUserId);

}

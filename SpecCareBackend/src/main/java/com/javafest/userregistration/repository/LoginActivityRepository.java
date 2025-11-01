package com.javafest.userregistration.repository;

import com.javafest.userregistration.dto.DailyLoginCount;
import com.javafest.userregistration.entity.LoginActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface LoginActivityRepository extends JpaRepository<LoginActivity, Long> {

    // Custom query to count distinct users who logged in on a particular day
    @Query("SELECT COUNT(DISTINCT la.user.id) FROM LoginActivity la WHERE DATE(la.loginTime) = :date")
    long countUniqueLoginsByDate(LocalDate date);

    @Query("SELECT new com.javafest.userregistration.dto.DailyLoginCount(CAST(DATE(la.loginTime) AS string), COUNT(DISTINCT la.user.id)) " +
            "FROM LoginActivity la " +
            "WHERE DATE(la.loginTime) BETWEEN :startDate AND :endDate " +
            "GROUP BY DATE(la.loginTime) " +
            "ORDER BY DATE(la.loginTime)")
    List<DailyLoginCount> countUniqueLoginsByDateRange(LocalDate startDate, LocalDate endDate);
}

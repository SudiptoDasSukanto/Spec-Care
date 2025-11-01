package com.javafest.userregistration.repository;

import com.javafest.userregistration.dto.DailyCollectionIncome;
import com.javafest.userregistration.entity.PaymentTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {

//    Optional<PaymentTransaction> findBySessionId(Long id);
//    Optional<PaymentTransaction> findByEventId(Long id);
    Optional<PaymentTransaction> findByTransactionId(String id);

    List<PaymentTransaction> findByUser_Id(Long userId);

    @Query("SELECT pt FROM PaymentTransaction pt WHERE DATE(pt.paymentTime) = DATE(:date)")
    List<PaymentTransaction> findAllByTransactionDate(LocalDateTime date);

    @Query("SELECT new com.javafest.userregistration.dto.DailyCollectionIncome(CAST(DATE(pt.paymentTime) AS string), " +
            "SUM(COALESCE(s.therapistFee, 0) + COALESCE(er.amount, 0))) " +
            "FROM PaymentTransaction pt " +
            "LEFT JOIN pt.session s " +
            "LEFT JOIN pt.eventRegistration er " +
            "WHERE DATE(pt.paymentTime) BETWEEN :startDate AND :endDate " +
            "GROUP BY DATE(pt.paymentTime) " +
            "ORDER BY DATE(pt.paymentTime)")
    List<DailyCollectionIncome> findIncomeByDateRange(LocalDate startDate, LocalDate endDate);


}

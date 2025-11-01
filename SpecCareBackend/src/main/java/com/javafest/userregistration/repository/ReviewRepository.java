package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.PaymentTransaction;
import com.javafest.userregistration.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.therapist.id = :therapistId")
    double calculateAverageRatingForTherapist(@Param("therapistId") Long therapistId);

    @Query("SELECT r FROM Review r WHERE r.therapist.id = :therapistId")
    List<Review> findAllByTherapistId(@Param("therapistId") Long therapistId);

    boolean existsByPaymentTransaction(PaymentTransaction paymentTransaction);
}

package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.DailyCollection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface DailyCollectionRepository extends JpaRepository<DailyCollection, Long> {

    // Find by date to check if an entry exists for the current day
    Optional<DailyCollection> findByDate(LocalDate date);
}

package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Repository
public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {
    @Query("SELECT er.user FROM EventRegistration er WHERE er.event.id = :eventId")
    List<AppUser> findUsersByEventId(@Param("eventId") Long eventId);



}

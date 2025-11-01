package com.javafest.userregistration.repository;

import com.javafest.userregistration.entity.DegreeOfTherapist;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DegreeRepository extends JpaRepository<DegreeOfTherapist, Long> {
}

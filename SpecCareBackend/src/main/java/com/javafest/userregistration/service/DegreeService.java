package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.DegreeOfTherapist;
import com.javafest.userregistration.repository.DegreeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DegreeService {

    @Autowired
    private DegreeRepository degreeRepository;

    public DegreeOfTherapist addDegree(DegreeOfTherapist degree) {
        return degreeRepository.save(degree);
    }

    public List<DegreeOfTherapist> getAllDegree() {
        return degreeRepository.findAll();
    }

    public void deleteDegree(Long id) {
        degreeRepository.deleteById(id);
    }
}

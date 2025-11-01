package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.RecommendationRequestDTO;
import com.javafest.userregistration.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @PostMapping("/recommendations")
    public ResponseEntity<?> getTherapistRecommendations(@RequestBody RecommendationRequestDTO requestDTO) {


        // Extract data from the DTO
        String condition = requestDTO.getPatientCondition();
        String location = requestDTO.getLocation();
        Long fee = requestDTO.getTherapistFee();
        String expertise = requestDTO.getExpertise();


        // Call the service method
        Map<String, Object> recommendations = recommendationService.getTherapistRecommendations(condition, location, fee, expertise);

        return ResponseEntity.ok(recommendations);
    }

    @GetMapping("/test")
    public ResponseEntity<?> hello(){
        return new ResponseEntity<>("hello", HttpStatus.OK);
    }

}

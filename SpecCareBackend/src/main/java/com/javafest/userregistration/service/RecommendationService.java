package com.javafest.userregistration.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class RecommendationService {

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> getTherapistRecommendations(String condition, String location, Long fee, String expertise) {
        // Prepare the input data for the recommendation API

        if (condition == null || location == null || fee == null || expertise == null) {
            throw new IllegalArgumentException("Input parameters must not be null.");
        }

        System.out.println("I am here");
        Map<String, Object> requestData = new HashMap<>();
        requestData.put("patient_condition", condition);
        requestData.put("location", location);
        requestData.put("therapist_fee", fee);
        requestData.put("expertise", expertise);



        // Call the Flask API to get therapist recommendations
        String url = "http://127.0.0.1:5000/recommend";
        Map<String, Object> response = restTemplate.postForObject(url, requestData, Map.class);

        if (response == null) {
            throw new RuntimeException("No response from the Flask API.");
        }
        return response;
    }
}

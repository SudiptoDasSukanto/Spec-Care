package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.ReviewDTO;
import com.javafest.userregistration.service.ReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @PostMapping("/addReview")
    public ResponseEntity<?> addReview(@RequestBody ReviewDTO reviewDTO) {
        return reviewService.addReview(reviewDTO);
    }

    @GetMapping("/getAllReview")
    public ResponseEntity<?> getAllReviews() {
        return reviewService.getAllReviews();
    }

    @GetMapping("/getReviewOfTherapist/{therapistId}")
    public ResponseEntity<?> getAllReviewsByTherapistId(@PathVariable Long therapistId) {
        return reviewService.getAllReviewsByTherapistId(therapistId);
    }

}

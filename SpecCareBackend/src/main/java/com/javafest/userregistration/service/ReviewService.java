package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.ReviewDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.PaymentTransaction;
import com.javafest.userregistration.entity.Review;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.repository.PaymentTransactionRepository;
import com.javafest.userregistration.repository.ReviewRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.utils.ApiResponse;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.config.annotation.web.oauth2.resourceserver.OpaqueTokenDsl;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private PaymentTransactionRepository paymentTransactionRepository;

    public ResponseEntity<?> addReview(ReviewDTO reviewDTO) {


        Optional<PaymentTransaction> paymentTransaction = paymentTransactionRepository.findById(reviewDTO.getPaymentTransactionId());
        if (paymentTransaction.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error", "Transaction Id isn't found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }


        AppUser user = userRepository.findById(paymentTransaction.get().getUser().getId())
                .orElse(null);
        if (user == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error", "User not found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }

        Therapist therapist = therapistRepository.findById(paymentTransaction.get().getSession().getTherapist().getId())
                .orElse(null);
        if (therapist == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error", "Therapist not found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }




        Review review = new Review();
        review.setComment(reviewDTO.getComment());
        review.setRating(reviewDTO.getRating());
        review.setReviewer(user);
        review.setTherapist(therapist);
        review.setPaymentTransaction(paymentTransaction.get());

        review.setCreatedAt(LocalDateTime.now()); // Set createdAt explicitly

        reviewRepository.save(review);

        double averageRating = reviewRepository.calculateAverageRatingForTherapist(therapist.getId());
        therapist.setRating(averageRating); // Update the average rating for the therapist
        therapistRepository.save(therapist);



        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return new ResponseEntity<>(ApiResponse.create("Review","Review Added",statusCodeValue,statusCode), HttpStatus.OK);
    }

    public ResponseEntity<List<Review>> getAllReviews() {
        List<Review> reviews = reviewRepository.findAll();
        return new ResponseEntity<>(reviews, HttpStatus.OK);
    }
    public ResponseEntity<?> getAllReviewsByTherapistId(Long therapistId) {
        Therapist therapist = therapistRepository.findById(therapistId)
                .orElse(null);

        if (therapist == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error", "Therapist not found", statusCodeValue, statusCode), HttpStatus.NOT_FOUND);
        }

        List<Review> reviews = reviewRepository.findAllByTherapistId(therapistId);

        // Map the reviews to ReviewDTOs and include the reviewer's name and picture
        List<ReviewDTO> reviewDTOs = reviews.stream().map(review -> {
            ReviewDTO reviewDTO = new ReviewDTO();
            reviewDTO.setComment(review.getComment());
            reviewDTO.setRating(review.getRating());
            reviewDTO.setReviewerName(review.getReviewer().getFirstName()+review.getReviewer().getLastName()); // Assume AppUser has a 'name' field
            reviewDTO.setReviewerPic(review.getReviewer().getDp()); // Assume AppUser has a 'profilePicture' field
            reviewDTO.setCreated_at(review.getCreatedAt());
            reviewDTO.setReviewerID(review.getReviewer().getId());
            return reviewDTO;
        }).collect(Collectors.toList());

        return new ResponseEntity<>(reviewDTOs, HttpStatus.OK);
    }


}

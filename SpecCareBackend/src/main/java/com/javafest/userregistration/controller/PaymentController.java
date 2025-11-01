package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.EventPaymentHistoryDTO;
import com.javafest.userregistration.dto.SessionPaymentHistoryDTO;
import com.javafest.userregistration.entity.*;
import com.javafest.userregistration.repository.*;
import com.javafest.userregistration.service.SSLCommerzPaymentService;
import com.javafest.userregistration.utils.PaymentHistoryResponse;
import jakarta.servlet.http.HttpServletResponse;
import jdk.jfr.Event;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.session.SessionRegistry;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class PaymentController {

    @Autowired
    private SSLCommerzPaymentService sslCommerzPaymentService;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private EventRegistrationRepository eventRegistrationRepository;

    @Autowired
    private PaymentTransactionRepository paymentTransactionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    // 1. Endpoint to initiate payment
    @PostMapping("/initiatePaymentForSession/{sessionId}")
    public ResponseEntity<?> initiatePaymentForSession(@PathVariable Long sessionId) {
        Optional<Session> session = sessionRepository.findById(sessionId);
        Session session1 = session.get();
        String paymentUrl = sslCommerzPaymentService.initiatePaymentForSession(session1,session1.getTherapistFee(),session.get().getPatient());
        return ResponseEntity.ok(paymentUrl);
    }

    @PostMapping("/initiatePaymentForEvent/{eventRegId}")
    public ResponseEntity<?> initiatePaymentForEvent(@PathVariable Long eventRegId) {
        Optional<EventRegistration> eventRegistration = eventRegistrationRepository.findById(eventRegId);
        EventRegistration eventRegistration1 = eventRegistration.get();

        String paymentUrl = sslCommerzPaymentService.initiatePaymentForEvent(eventRegistration1, eventRegistration1.getAmount(),eventRegistration.get().getUser());
        return ResponseEntity.ok(paymentUrl); // Send the payment gateway URL to the client
    }

    // 2. Endpoint to handle payment success
    @PostMapping("/paymentSuccessForSession")
    public void paymentSuccessForSession(@RequestParam("val_id") String validationId,
                                                      @RequestParam("tran_id") String transactionId,
                                                      HttpServletResponse response) throws IOException {
        System.out.println(transactionId);
        Optional<PaymentTransaction> paymentTransactionOpt = paymentTransactionRepository.findByTransactionId(transactionId);

        if (!paymentTransactionOpt.isPresent()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Transaction not found");
            return;
        }

        PaymentTransaction paymentTransaction = paymentTransactionOpt.get();
        Optional<Session> session = sessionRepository.findById(paymentTransaction.getSession().getId());
        Session session1 = session.get();

        boolean isValid = sslCommerzPaymentService.validatePayment(validationId);
        if (isValid) {
            paymentTransaction.setPaymentTime(LocalDateTime.now());
            paymentTransaction.setStatus("SUCCESS");
            paymentTransactionRepository.save(paymentTransaction);

            session1.setSessionStatus("Completed");
            sessionRepository.save(session1);
            // Redirect to the success page
            response.sendRedirect("http://localhost:5173/history");
        } else {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Payment Validation Failed");
        }
    }

    @PostMapping("/paymentSuccessForEvent")
    public void paymentSuccessForEvent(@RequestParam("val_id") String validationId,
                                       @RequestParam("tran_id") String transactionId,
                                       HttpServletResponse response) throws IOException {
        System.out.println(transactionId);

        Optional<PaymentTransaction> paymentTransactionOpt = paymentTransactionRepository.findByTransactionId(transactionId);

        if (!paymentTransactionOpt.isPresent()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Transaction not found");
            return;
        }

        PaymentTransaction paymentTransaction = paymentTransactionOpt.get();
        boolean isValid = sslCommerzPaymentService.validatePayment(validationId);

        if (isValid) {
            paymentTransaction.setPaymentTime(LocalDateTime.now());
            paymentTransaction.setStatus("SUCCESS");
            paymentTransactionRepository.save(paymentTransaction);

            // Redirect to the success page
            response.sendRedirect("http://localhost:5173/history");
        } else {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Payment Validation Failed");
        }
    }


    // 3. Endpoint to handle payment failure
    @GetMapping("/paymentFail")
    public ResponseEntity<?> handlePaymentFailure() {
        return ResponseEntity.badRequest().body("Payment Failed");
    }

    // 4. Endpoint to handle payment cancellation
    @GetMapping("/paymentCancel")
    public ResponseEntity<?> handlePaymentCancellation() {
        return ResponseEntity.ok("Payment Cancelled");
    }


    @GetMapping("/paymentHistory/{userId}")
    public ResponseEntity<?> getPaymentHistoryByUserId(@PathVariable Long userId) {
        // Fetch the user by ID
        AppUser user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return ResponseEntity.badRequest().body("User not found");
        }

        // Fetch payment transactions by user ID
        List<PaymentTransaction> paymentTransactions = paymentTransactionRepository.findByUser_Id(userId);

        // Separate payments for sessions and events
        List<SessionPaymentHistoryDTO> sessionPayments = paymentTransactions.stream()
                .filter(transaction -> transaction.getSession() != null)
                .map(transaction -> {
                    // Check if a review exists for this payment transaction
                    boolean reviewDone = reviewRepository.existsByPaymentTransaction(transaction);

                    return new SessionPaymentHistoryDTO(
                            transaction.getId(),
                            transaction.getTransactionId(),
                            transaction.getStatus(),
                            transaction.getSession().getTherapist().getAppUser().getFirstName()+transaction.getSession().getTherapist().getAppUser().getLastName(),
                            transaction.getSession().getTherapistFee(),
                            transaction.getPaymentTime(),
                            reviewDone // Include the review status
                    );
                })
                .collect(Collectors.toList());

        List<EventPaymentHistoryDTO> eventPayments = paymentTransactions.stream()
                .filter(transaction -> transaction.getEventRegistration() != null)
                .map(transaction -> new EventPaymentHistoryDTO(
                        transaction.getId(),
                        transaction.getTransactionId(),
                        transaction.getStatus(),
                        transaction.getEventRegistration().getEvent().getTitle(),  // Assuming event has a name
                        transaction.getEventRegistration().getAmount() ,
                        transaction.getPaymentTime()// Assuming this is the amount for event registration
                ))
                .collect(Collectors.toList());

        // Return both session and event payments in the response
        return ResponseEntity.ok(new PaymentHistoryResponse(sessionPayments, eventPayments));
    }



}

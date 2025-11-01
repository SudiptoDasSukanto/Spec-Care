package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.ArrangeSessionDTO;
import com.javafest.userregistration.dto.BlogDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Session;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.entity.TherapistAvailability;
import com.javafest.userregistration.repository.SessionRepository;
import com.javafest.userregistration.repository.TherapistAvailabilityRepository;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.PaymentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class SessionService {

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SSLCommerzPaymentService sslCommerzPaymentService;

    @Autowired
    private ChatService chatService;

    @Autowired
    private TherapistAvailabilityRepository therapistAvailabilityRepository;

    public ResponseEntity<?> arrangeSession(ArrangeSessionDTO dto) {

        Optional<AppUser> patient = userRepository.findById(dto.getPatientId());
        Optional<Therapist> therapist = therapistRepository.findById(dto.getTherapistId());

        if (patient.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Not Found","Patient Not Found",HttpStatus.NO_CONTENT.value(), HttpStatus.NOT_FOUND.toString()), HttpStatus.NOT_FOUND);
        }

        if (therapist.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Not Found","Therapist Not Found",HttpStatus.NO_CONTENT.value(), HttpStatus.NOT_FOUND.toString()), HttpStatus.NOT_FOUND);
        }


        TherapistAvailability availability = therapistAvailabilityRepository
                .findByTherapistIdAndDate(dto.getTherapistId(), dto.getSessionDate())
                .orElseThrow(() -> new ResourceNotFoundException("Therapist availability not found"));

        // Check if the session falls within therapist's available time
        if (dto.getStartTime().isBefore(availability.getStartTime()) ||
                dto.getEndTime().isAfter(availability.getEndTime())) {
            throw new IllegalStateException("Session time is outside therapist's availability");
        }

        // Fetch booked sessions and check for conflicts
        List<Session> bookedSessions = sessionRepository
                .findByTherapistIdAndSessionDateTimeBetween(
                        dto.getTherapistId(),
                        dto.getSessionDate().atTime(dto.getStartTime()),
                        dto.getSessionDate().atTime(dto.getEndTime())
                );

        // If there's any conflict with an already booked session, return false
        boolean isConflict = bookedSessions.stream()
                .anyMatch(session ->
                        session.getStartTime().isBefore(dto.getEndTime()) &&
                                session.getEndTime().isAfter(dto.getStartTime()));

        if (isConflict) {
            throw new IllegalStateException("Selected time slot is already booked");
        }


        Session session = new Session();
        session.setPatient(patient.get());
        session.setTherapist(therapist.get());
        session.setDate(dto.getSessionDate());
        session.setStartTime(dto.getStartTime());
        session.setEndTime(dto.getEndTime());
        session.setPatientCondition(dto.getPatientCondition());
        session.setLocation(dto.getLocation());
        session.setTherapistFee(therapist.get().getOfflineFee());
        session.setSessionDateTime(LocalDateTime.now());
        session.setSessionDateTime(dto.getSessionDateTime());
        session.setSessionStatus("scheduled");

        sessionRepository.save(session);


        String greetingMessageTherapist = "Wellcome to The Session";
        chatService.saveFirstMessage(therapist.get().getAppUser().getId(), patient.get().getId(), greetingMessageTherapist);

//
//
//        Long amount = therapist.get().getOfflineFee(); // For example
//        String paymentUrl = sslCommerzPaymentService.initiatePayment(session.getId().toString(), amount, patient.get());

        // Return payment URL to redirect user

        return new ResponseEntity<>(session,HttpStatus.OK);
    }

    public ResponseEntity<?> getAllSessions() {
        List<ArrangeSessionDTO> sessions = sessionRepository.findAll().stream()
                .map(session -> {
                    // Manually map the fields from Blog entity to BlogDTO
                    ArrangeSessionDTO arrangeSessionDTO = new ArrangeSessionDTO();
                    arrangeSessionDTO.setId(session.getId());
                    arrangeSessionDTO.setPatientId(session.getPatient().getId());
                    arrangeSessionDTO.setTherapistId(session.getTherapist().getId());
                    arrangeSessionDTO.setPatientCondition(session.getPatientCondition());
                    arrangeSessionDTO.setLocation(session.getLocation());
                    arrangeSessionDTO.setSessionDateTime(session.getSessionDateTime());
                    arrangeSessionDTO.setFeedback(session.getFeedback());
                    arrangeSessionDTO.setRating(session.getRating());
                    arrangeSessionDTO.setSessionStatus(session.getSessionStatus());


                    return arrangeSessionDTO;
                })
                .collect(Collectors.toList());

        return new ResponseEntity<>(sessions, HttpStatus.OK);
    }

    public ApiResponse updateSession(Long id, ArrangeSessionDTO dto) {
        Optional<Session> optionalSession = sessionRepository.findById(id);
        if (optionalSession.isEmpty()) {
            return ApiResponse.create("error", "Session not found", HttpStatus.NOT_FOUND.value(), HttpStatus.NOT_FOUND.toString());
        }

        Session session = optionalSession.get();
        // Update only feedback, rating, and session status
        if (dto.getFeedback() != null) {
            session.setFeedback(dto.getFeedback());
        }
        if (dto.getRating() != null) {
            session.setRating(dto.getRating());
        }
        if (dto.getSessionStatus() != null) {
            session.setSessionStatus(dto.getSessionStatus());
        }

        sessionRepository.save(session);

        return ApiResponse.create("success", "Session updated successfully", HttpStatus.OK.value(), HttpStatus.OK.toString());
    }


}

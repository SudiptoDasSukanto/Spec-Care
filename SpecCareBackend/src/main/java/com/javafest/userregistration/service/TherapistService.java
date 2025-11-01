package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.ReturnAllTherapistDTO;
import com.javafest.userregistration.dto.TherapistAvailabilityDTO;
import com.javafest.userregistration.entity.Session;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.entity.TherapistAvailability;
import com.javafest.userregistration.repository.SessionRepository;
import com.javafest.userregistration.repository.TherapistAvailabilityRepository;
import com.javafest.userregistration.repository.TherapistRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.rest.webmvc.ResourceNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TherapistService {

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private TherapistAvailabilityRepository therapistAvailabilityRepository;

    @Autowired
    private SessionRepository sessionRepository;

    // Fetch all therapists with limited data (DTO)
    public ResponseEntity<Page<ReturnAllTherapistDTO>> getAllTherapists(String name, String degrees, Pageable pageable) {
        List<String> degreesList = null;

        // Convert degrees string to a list, splitting by space
        if (degrees != null && !degrees.isEmpty()) {
            degreesList = Arrays.stream(degrees.split(","))
                    .map(String::trim) // Trim spaces around each degree
                    .collect(Collectors.toList());
        }

        Page<Therapist> pagedTherapists = therapistRepository.findAllByNameAndDegrees(name, degreesList, pageable);

        Page<ReturnAllTherapistDTO> therapistDTOs = pagedTherapists.map(therapist -> {
            ReturnAllTherapistDTO therapistDTO = new ReturnAllTherapistDTO();
            therapistDTO.setId(therapist.getId());
            therapistDTO.setName(therapist.getAppUser().getFirstName() + " " + therapist.getAppUser().getLastName());
            therapistDTO.setDp(therapist.getAppUser().getDp());
            therapistDTO.setBio(therapist.getBio());
            therapistDTO.setRegistrationNumber(therapist.getRegistrationNumber());
            therapistDTO.setDegrees(therapist.getDegrees());
            therapistDTO.setPhoneNumber(therapist.getAppUser().getContactNo());
            therapistDTO.setHospitalName(therapist.getCurrentHospital());
            therapistDTO.setRating(therapist.getRating());
            therapistDTO.setVerify(therapist.getVerify());

            return therapistDTO;
        });

        return new ResponseEntity<>(therapistDTOs, HttpStatus.OK);
    }

    // Fetch therapist by ID with all details
    public ResponseEntity<?> getTherapistById(Long id) {
        Optional<Therapist> optionalTherapist = therapistRepository.findById(id);
        if (optionalTherapist.isPresent()) {
            Therapist therapist = optionalTherapist.get();
            return new ResponseEntity<>(therapist, HttpStatus.OK); // Returns the full entity
        } else {
            return new ResponseEntity<>("Therapist not found", HttpStatus.NOT_FOUND);
        }
    }


    public void updateTherapistAvailability(Long therapistId, List<TherapistAvailabilityDTO> availabilityDTOs) {
        Therapist therapist = therapistRepository.findById(therapistId)
                .orElseThrow(() -> new ResourceNotFoundException("Therapist not found"));

        // Clear existing availability for the therapist
        //therapistAvailabilityRepository.deleteByTherapistId(therapistId);

        // Save new availability
        for (TherapistAvailabilityDTO availabilityDTO : availabilityDTOs) {
            TherapistAvailability availability = new TherapistAvailability();
            availability.setTherapist(therapist);
            availability.setDate(availabilityDTO.getDate());
            availability.setStartTime(availabilityDTO.getStartTime());
            availability.setEndTime(availabilityDTO.getEndTime());

            therapistAvailabilityRepository.save(availability);
        }
    }

    public List<LocalTime> getAvailableSlots(Long therapistId, LocalDate date) {
        //System.out.println("Therapist ID: " + therapistId + ", Date: " + date);

        // Fetch therapist's availability for the given date
        Optional<TherapistAvailability> therapistAvailability = therapistAvailabilityRepository
                .findByTherapistIdAndDate(therapistId, date);

        // Check if availability is present before accessing it
        if (therapistAvailability.isEmpty()) {
            //System.out.println("No availability found for therapist ID: " + therapistId + " on date: " + date);
            throw new ResourceNotFoundException("Therapist availability not found for date: " + date);
        }

        TherapistAvailability availability = therapistAvailability.get();

        // Fetch booked sessions on this date
        List<Session> bookedSessions = sessionRepository
                .findByTherapistIdAndDate(therapistId, date);

        System.out.println("Booked sessions: " + bookedSessions);

        // Available time slots
        List<LocalTime> availableSlots = new ArrayList<>();
        LocalTime currentTimeSlot = availability.getStartTime();
        System.out.println("currentTimeSlot      " +  currentTimeSlot);

        // Loop through in 30-minute intervals (or 120-minute, depending on your interval)
        while (currentTimeSlot.isBefore(availability.getEndTime())) {
            LocalTime nextSlot = currentTimeSlot.plusMinutes(120); // 2-hour intervals
            System.out.println("nextSlot      " +  nextSlot);
            // Check if the time slot conflicts with any booked session
            LocalTime finalCurrentTimeSlot = currentTimeSlot;
            boolean isSlotAvailable = bookedSessions.stream()
                    .noneMatch(session ->
                            session.getStartTime().isBefore(nextSlot) &&
                                    session.getEndTime().isAfter(finalCurrentTimeSlot));

            // Add the slot if it's available
            if (isSlotAvailable) {
                availableSlots.add(finalCurrentTimeSlot);
            }

            // Move to the next time slot
            currentTimeSlot = nextSlot;
        }

        //System.out.println("Available slots: " + availableSlots);
        return availableSlots;
    }


    public Therapist updateVerifyStatus(Long appUserId, Boolean verifyStatus) {
        Therapist therapist = therapistRepository.findByAppUser_Id(appUserId)
                .orElseThrow(() -> new RuntimeException("Therapist not found"));

        therapist.setVerify(verifyStatus);
        return therapistRepository.save(therapist);
    }


}

package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.ReturnAllTherapistDTO;
import com.javafest.userregistration.dto.TherapistAvailabilityDTO;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.service.SessionService;
import com.javafest.userregistration.service.TherapistService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class TherapistController {
    @Autowired
    private TherapistService therapistService;

    @Autowired
    private TherapistRepository therapistRepository;


    @Autowired
    private SessionService sessionService;

    @PutMapping("/{appUserId}/availability")
    public ResponseEntity<?> updateAvailability(
            @PathVariable Long appUserId,
            @RequestBody List<TherapistAvailabilityDTO> availabilityDTOs) {

        Optional<Therapist> therapist = therapistRepository.findByAppUser_Id(appUserId);

        Therapist therapist1 = therapist.get();

        therapistService.updateTherapistAvailability(therapist1.getId(), availabilityDTOs);
        return ResponseEntity.ok("Availability updated successfully");
    }

    @GetMapping("/{therapistId}/available-slots")
    public ResponseEntity<List<LocalTime>> getAvailableSlots(
            @PathVariable Long therapistId,
            @RequestParam LocalDate date) {
        List<LocalTime> availableSlots = therapistService.getAvailableSlots(therapistId, date);
        return ResponseEntity.ok(availableSlots);
    }


    @GetMapping("/alltherapist")
    public ResponseEntity<Page<ReturnAllTherapistDTO>> getAllTherapists(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String degrees,
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        return therapistService.getAllTherapists(name, degrees, pageable);
    }

    // Get therapist by ID with full details
    @GetMapping("/therapists/{id}")
    public ResponseEntity<?> getTherapistById(@PathVariable Long id) {
        return therapistService.getTherapistById(id);
    }

    @PutMapping("/{appUserId}/verify")
    public Therapist updateVerifyStatus(
            @PathVariable Long appUserId,
            @RequestParam Boolean verifyStatus) {
        return therapistService.updateVerifyStatus(appUserId, verifyStatus);
    }



}

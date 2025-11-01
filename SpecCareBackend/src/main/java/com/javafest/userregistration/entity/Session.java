package com.javafest.userregistration.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "sessions")
public class Session {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private AppUser patient;

    @ManyToOne
    @JoinColumn(name = "therapist_id", nullable = false)
    private Therapist therapist;

    @Column(nullable = false)
    private String patientCondition; // e.g., 'autism', 'ADHD', etc.

    private String location; // Location of the session if applicable (e.g., online, specific address)

    private LocalDateTime sessionDateTime; // Date and time of the session

    private Long rating; // Rating given by the patient after the session

    private String feedback; // Feedback provided by the patient about the session

    // Additional fields for training data
    private Long therapistFee; // Fee charged by the therapist for the session

    @Column(name = "session_status")
    private String sessionStatus; // Status of the session (e.g., 'scheduled', 'completed', 'cancelled')


    private LocalDate date;

    private LocalTime startTime;  // Availability start time

    private LocalTime endTime;  // Availability end time
}

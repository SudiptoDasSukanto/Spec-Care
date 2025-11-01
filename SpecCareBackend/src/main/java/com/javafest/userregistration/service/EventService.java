package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.EventDTO;
import com.javafest.userregistration.dto.EventRegistrationDTO;
import com.javafest.userregistration.dto.EventUpdateDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Event;
import com.javafest.userregistration.entity.EventRegistration;
import com.javafest.userregistration.repository.EventRepository;
import com.javafest.userregistration.repository.EventRegistrationRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventRegistrationRepository registrationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public ResponseEntity<?> addEvent(EventDTO eventDTO) {
        Event event = modelMapper.map(eventDTO, Event.class);
        eventRepository.save(event);
        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return new ResponseEntity<>(ApiResponse.create("Event", "Event Added",statusCodeValue,statusCode), HttpStatus.OK);
    }

    public ResponseEntity<Page<EventDTO>> getAllEvents(Pageable pageable) {
        Page<Event> pagedEvents = eventRepository.findAll(pageable);
        Page<EventDTO> eventDTOs = pagedEvents.map(event -> modelMapper.map(event, EventDTO.class));
        return new ResponseEntity<>(eventDTOs, HttpStatus.OK);
    }

    public ResponseEntity<?> registerForEvent(EventRegistrationDTO registrationDTO) {
        Event event = eventRepository.findById(registrationDTO.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        AppUser user = userRepository.findById(registrationDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        EventRegistration registration = new EventRegistration();
        registration.setEvent(event);
        registration.setUser(user);
        registration.setAmount(event.getFee());

        registrationRepository.save(registration);
        return new ResponseEntity<>(registration,HttpStatus.OK);
    }


    public ApiResponse updateEvent(Long eventId, EventUpdateDTO updatedEventDTO) {
        Event existingEvent = eventRepository.findById(eventId)
                .orElse(null);
        if (existingEvent == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return ApiResponse.create("error", "Event not found", statusCodeValue, statusCode);
        }

        // Update event fields if they are not null
        if (updatedEventDTO.getTitle() != null) {
            existingEvent.setTitle(updatedEventDTO.getTitle());
        }
        if (updatedEventDTO.getDescription() != null) {
            existingEvent.setDescription(updatedEventDTO.getDescription());
        }
        if (updatedEventDTO.getCoverPictureUrl() != null) {
            existingEvent.setCoverPictureUrl(updatedEventDTO.getCoverPictureUrl());
        }
        if (updatedEventDTO.getStartTime() != null) {
            existingEvent.setStartTime(updatedEventDTO.getStartTime());
        }
        if (updatedEventDTO.getEndTime() != null) {
            existingEvent.setEndTime(updatedEventDTO.getEndTime());
        }
        if (updatedEventDTO.getLocation() != null) {
            existingEvent.setLocation(updatedEventDTO.getLocation());
        }
        if (updatedEventDTO.getEventType() != null) {
            existingEvent.setEventType(updatedEventDTO.getEventType());
        }
        if (updatedEventDTO.getFee() != 0) {
            existingEvent.setFee(updatedEventDTO.getFee());
        }

        eventRepository.save(existingEvent);

        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return ApiResponse.create("Done", "Event Updated", statusCodeValue, statusCode);
    }

    public ApiResponse deleteEvent(Long eventId) {
        // Check if the event exists
        Optional<Event> existingEvent = eventRepository.findById(eventId);
        if (existingEvent.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return ApiResponse.create("error", "Event not found", statusCodeValue, statusCode);
        }

        // Delete the event
        eventRepository.deleteById(eventId);

        // Return success response
        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return ApiResponse.create("success", "Event deleted successfully", statusCodeValue, statusCode);
    }

}

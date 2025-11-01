package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.EventDTO;
import com.javafest.userregistration.dto.EventRegistrationDTO;
import com.javafest.userregistration.dto.EventRegistrationDTO;
import com.javafest.userregistration.dto.EventUpdateDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Blog;
import com.javafest.userregistration.entity.Event;
import com.javafest.userregistration.entity.EventRegistration;
import com.javafest.userregistration.repository.EventRegistrationRepository;
import com.javafest.userregistration.repository.EventRepository;
import com.javafest.userregistration.service.EventService;
import com.javafest.userregistration.utils.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class EventController {

    @Autowired
    private EventService eventService;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventRegistrationRepository eventRegistrationRepository;

    @PostMapping("/addEvent")
    public ResponseEntity<?> addEvent(@RequestBody EventDTO eventDTO) {
        return eventService.addEvent(eventDTO);
    }

    @GetMapping("/allEvent")
    public ResponseEntity<Page<EventDTO>> getAllEvents(
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        return eventService.getAllEvents(pageable);
    }

    @PostMapping("/registerForEvent")
    public ResponseEntity<?> registerForEvent(@RequestBody EventRegistrationDTO registrationDTO) {
        return eventService.registerForEvent(registrationDTO);
    }
    @GetMapping("/findEvent/{id}")
    public ResponseEntity<?> findBlogById(@PathVariable Long id){
        Optional<Event> optionalBlog =  eventRepository.findById(id);
        if(optionalBlog.isEmpty()){
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("Not Found","Blogs doesn't exist",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }

        Event event = optionalBlog.get();
        return  new ResponseEntity<>(event,HttpStatus.OK);
    }

    @PutMapping("/updateEvent/{id}")
    public ResponseEntity<?> updateEvent(@PathVariable Long id, @RequestBody EventUpdateDTO eventUpdateDTO) {
        ApiResponse response = eventService.updateEvent(id, eventUpdateDTO);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @DeleteMapping("/deleteEvent/{id}")
    public ResponseEntity<?> deleteEvent(@PathVariable Long id) {
        ApiResponse response = eventService.deleteEvent(id);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/registeredUserForthatEvent")
    public ResponseEntity<?> getUsersByEventId(@RequestParam Long eventId) {

        return ResponseEntity.ok(eventRegistrationRepository.findUsersByEventId(eventId));
    }

}

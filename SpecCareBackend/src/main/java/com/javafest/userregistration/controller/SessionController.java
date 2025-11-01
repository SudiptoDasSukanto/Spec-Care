package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.ArrangeSessionDTO;
import com.javafest.userregistration.entity.Session;
import com.javafest.userregistration.service.SessionService;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.PaymentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RequestMapping("/auth")
public class SessionController {

    @Autowired
    private SessionService sessionService;

    @PostMapping("/arrangeSession")
    public ResponseEntity<?> arrangeSession(@RequestBody ArrangeSessionDTO dto) {

        return new ResponseEntity<>(sessionService.arrangeSession(dto), HttpStatus.OK);
    }

    @GetMapping("/allSession")
    public ResponseEntity<?> getAllSessions() {
        return  sessionService.getAllSessions();

    }


    @PutMapping("/updateRating/{id}")
    public ResponseEntity<ApiResponse> updateSession(@PathVariable Long id, @RequestBody ArrangeSessionDTO dto) {
        ApiResponse response = sessionService.updateSession(id, dto);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

}

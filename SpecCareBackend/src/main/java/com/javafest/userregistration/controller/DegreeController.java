package com.javafest.userregistration.controller;

import com.javafest.userregistration.entity.DegreeOfTherapist;
import com.javafest.userregistration.service.DegreeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class DegreeController {

    @Autowired
    private DegreeService degreeService;

    @PostMapping("/addDegree")
    public ResponseEntity<DegreeOfTherapist> addEventType(@RequestBody DegreeOfTherapist degree) {
        return ResponseEntity.ok(degreeService.addDegree(degree));
    }

    @GetMapping("/getAllDegree")
    public ResponseEntity<List<DegreeOfTherapist>> getAllEventTypes() {
        return ResponseEntity.ok(degreeService.getAllDegree());
    }

    @DeleteMapping("/deleteDegree/{id}")
    public ResponseEntity<String> deleteEventType(@PathVariable Long id) {
        degreeService.deleteDegree(id);
        return new ResponseEntity<>("Degree type deleted successfully", HttpStatus.OK);
    }
}

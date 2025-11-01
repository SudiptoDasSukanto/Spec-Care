package com.javafest.userregistration.controller;

import com.javafest.userregistration.entity.Contact;
import com.javafest.userregistration.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class ContactController {

    @Autowired
    private ContactService contactService;

    // POST API to submit feedback/complaint
    @PostMapping("/messageForAdmin")
    public Contact submitMessage(@RequestBody Contact contact) {
        return contactService.submitContactMessage(contact);
    }

    // GET API to retrieve all feedback/complaints
    @GetMapping("/allContact")
    public List<Contact> getAllMessages() {
        return contactService.getAllMessages();
    }


    @PutMapping("/replyStatus/{id}")
    public ResponseEntity<?> replyStatus(@PathVariable Long id){
        return contactService.replyStatus(id);
    }

}

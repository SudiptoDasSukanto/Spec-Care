package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.Contact;
import com.javafest.userregistration.repository.ContactRepository;
import com.javafest.userregistration.utils.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    // Save contact message
    public Contact submitContactMessage(Contact contact) {
        contact.setSubmittedAt(LocalDateTime.now()); // Set current time
        return contactRepository.save(contact);
    }

    // Get all contact messages
    public List<Contact> getAllMessages() {
        return contactRepository.findAll();
    }

    public ResponseEntity<?> replyStatus(Long id){
        Optional<Contact> contact = contactRepository.findById(id);

        if(contact.isEmpty()){
            return new ResponseEntity<>(ApiResponse.create("Not found","This user not exist", HttpStatus.NOT_FOUND.value(), HttpStatus.NOT_FOUND.toString()),HttpStatus.NOT_FOUND);

        }

        Contact contact1 = contact.get();

        contact1.setReply(true);
        contactRepository.save(contact1);

        return new ResponseEntity<>(ApiResponse.create("Done","Reply done", HttpStatus.OK.value(), HttpStatus.OK.toString()),HttpStatus.OK);
    }

}

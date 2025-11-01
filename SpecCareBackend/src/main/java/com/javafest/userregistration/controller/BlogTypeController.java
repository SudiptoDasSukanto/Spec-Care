package com.javafest.userregistration.controller;

import com.javafest.userregistration.entity.BlogType;
import com.javafest.userregistration.service.BlogTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class BlogTypeController {

    @Autowired
    private BlogTypeService blogTypeService;

    @PostMapping("/addBlogType")
    public ResponseEntity<BlogType> addBlogType(@RequestBody BlogType blogType) {
        return ResponseEntity.ok(blogTypeService.addBlogType(blogType));
    }

    @GetMapping("/getAllBlogTypes")
    public ResponseEntity<List<BlogType>> getAllBlogTypes() {
        return ResponseEntity.ok(blogTypeService.getAllBlogTypes());
    }

    @DeleteMapping("/deleteBlogType/{id}")
    public ResponseEntity<String> deleteBlogType(@PathVariable Long id) {
        blogTypeService.deleteBlogType(id);
        return new ResponseEntity<>("Blog type deleted successfully", HttpStatus.OK);
    }
}

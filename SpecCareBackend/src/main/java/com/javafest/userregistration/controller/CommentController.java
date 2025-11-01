package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.CommentDTO;
import com.javafest.userregistration.entity.Comment;
import com.javafest.userregistration.service.CommentService;

import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.CommentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class CommentController {

    @Autowired
    private CommentService commentService;

    @PostMapping("/addcomment")
    public ResponseEntity<?> addComment(@RequestBody CommentDTO commentDTO) {
        try {
            return commentService.addComment(commentDTO);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/comment/{blogId}")
    public ResponseEntity<?> getCommentsByBlogId(@PathVariable Long blogId) {
        try {
            List<CommentResponse> comments = commentService.getCommentsByBlogId(blogId);
            return ResponseEntity.ok(comments);
        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(ApiResponse.create("Error", e.getMessage(), HttpStatus.NOT_FOUND.value(),HttpStatus.NOT_FOUND.toString()),HttpStatus.NOT_FOUND);
        }
    }
}

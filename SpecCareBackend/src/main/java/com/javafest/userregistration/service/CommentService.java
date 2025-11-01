package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.CommentDTO;
import com.javafest.userregistration.entity.Blog;
import com.javafest.userregistration.entity.Comment;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.repository.BlogRepository;
import com.javafest.userregistration.repository.CommentRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.CommentResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private BlogRepository blogRepository;

    @Autowired
    private UserRepository userRepository;

    public ResponseEntity<?> addComment(CommentDTO commentDTO) {
        Optional<Blog> blogOptional = blogRepository.findById(commentDTO.getBlogId());
        Optional<AppUser> userOptional = userRepository.findById(commentDTO.getCommenterId());

        if (blogOptional.isEmpty() || userOptional.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error","User/Blog not found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);

        }

        Blog blog = blogOptional.get();
        AppUser user = userOptional.get();


        Comment comment = new Comment();
        comment.setBlog(blogOptional.get());
        comment.setCommenter(userOptional.get());
        comment.setComment(commentDTO.getComment());
        comment.setCreatedAt(LocalDateTime.now());

        commentRepository.save(comment);

        CommentResponse commentResponse = new CommentResponse();
        commentResponse.setId(comment.getId());
        commentResponse.setBlogId(blog.getId());
        commentResponse.setCommenterId(user.getId());
        commentResponse.setCommenterName(user.getFirstName());
        commentResponse.setCommenterDp(user.getDp());
        commentResponse.setComment(comment.getComment());
        commentResponse.setApiResponse(ApiResponse.create("Commented","Comment Done",HttpStatus.OK.value(),HttpStatus.OK.toString()));


        return new ResponseEntity<>(commentResponse,HttpStatus.OK);
    }

    public List<CommentResponse> getCommentsByBlogId(Long blogId) {
        List<Comment> comments = commentRepository.findByBlog_Id(blogId);

        Optional<Blog> blogOptional = blogRepository.findById(blogId);
        if (blogOptional.isEmpty()) {
            throw new IllegalArgumentException("Blog not found");
        }

        if (comments.isEmpty()) {
            throw new IllegalArgumentException("There is no comment for the Blog");
        }

        return comments.stream()
                .map(comment -> new CommentResponse(
                        comment.getId(),
                        comment.getBlog().getId(),
                        comment.getCommenter().getId(),
                        comment.getCommenter().getFirstName() + " " + comment.getCommenter().getLastName(),
                        comment.getCommenter().getDp(),
                        comment.getComment(),
                        ApiResponse.create("Success", "Comment retrieved successfully",HttpStatus.FOUND.value(), HttpStatus.FOUND.toString())
                ))
                .collect(Collectors.toList());
    }
}

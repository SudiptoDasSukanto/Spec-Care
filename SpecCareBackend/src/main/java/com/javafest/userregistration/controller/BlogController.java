package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.BlogDTO;
import com.javafest.userregistration.dto.BlogUpdateDTO;
import com.javafest.userregistration.dto.EventUpdateDTO;
import com.javafest.userregistration.entity.Blog;
import com.javafest.userregistration.repository.BlogRepository;
import com.javafest.userregistration.service.BlogService;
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



public class BlogController {

    @Autowired
    private BlogService blogService;
    @Autowired
    private BlogRepository blogRepository;

    @PostMapping("/addBlog")
    public ResponseEntity<?> addBlog(@RequestBody BlogDTO blogDTO) {
        return blogService.addBlog(blogDTO);
    }

    @GetMapping("/getBlogsByTypeAndTitle")
    public ResponseEntity<?> getAllBlogs(
            @RequestParam(required = false) String types,
            @RequestParam(required = false) String title,
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        return blogService.getBlogsByTypeAndTitle(types, title, pageable);
    }

    @GetMapping("/getPublishedBlogsByTypeAndTitle")
    public ResponseEntity<?> getAllPublishedBlogs(
            @RequestParam(required = false) String types,
            @RequestParam(required = false) String title,
            @PageableDefault(size = 10, page = 0) Pageable pageable) {

        return blogService.getAllPublishedBlogs(types, title, pageable);
    }

    @GetMapping("/findBlog/{id}")
    public ResponseEntity<?> findBlogById(@PathVariable Long id){
        Optional<Blog> optionalBlog =  blogRepository.findById(id);
        if(optionalBlog.isEmpty()){
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("Not Found","Blogs doesn't exist",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }

        Blog blog = optionalBlog.get();
        BlogDTO blogDTO = new BlogDTO();
        blogDTO.setTitle(blog.getTitle());
        blogDTO.setDescription(blog.getDescription());
        blogDTO.setCoverPictureUrl(blog.getCoverPictureUrl());
        blogDTO.setTypes(blog.getTypes());
        blogDTO.setId(blog.getId());
        blogDTO.setCreaterId(blog.getAppUser().getId());
        blogDTO.setAppuser_name(blog.getAppUser().getFirstName() + " " + blog.getAppUser().getLastName());
        blogDTO.setAppuser_photo(blog.getAppUser().getDp());
        return  new ResponseEntity<>(blogDTO,HttpStatus.OK);
    }

    @GetMapping("/findBlogByCreaterId/{appUserId}")
    public ResponseEntity<?> getBlogsByUserId(@PathVariable Long appUserId,
                                              @PageableDefault(size = 10, page = 0) Pageable pageable) {

        return blogService.getBlogsByAppUserId(appUserId,pageable);
    }

    @PutMapping("/updateBlog")
    public ResponseEntity<?> updateBlog(@RequestParam Long id, @RequestBody BlogUpdateDTO blogUpdateDTO) {
        ApiResponse response = blogService.updateBlog(id, blogUpdateDTO);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PutMapping("/updateBlogPublish")
    public ResponseEntity<?> updateBlogPublish(@RequestParam Long id, @RequestParam boolean publish) {
        return blogService.updateBlogPublish(id, publish);
    }



    @DeleteMapping("/deleteBlog/{id}")
    public ResponseEntity<?> deleteBlog(@PathVariable Long id) {
        ApiResponse response = blogService.deleteBlog(id);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

}

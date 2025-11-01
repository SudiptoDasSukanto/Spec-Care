package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.BlogDTO;
import com.javafest.userregistration.dto.BlogUpdateDTO;
import com.javafest.userregistration.dto.EventUpdateDTO;
import com.javafest.userregistration.entity.*;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.repository.*;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.ToxicityResponse;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BlogService {

    @Autowired
    private BlogRepository blogRepository;

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public ResponseEntity<?> addBlog(BlogDTO blogDTO) {
        AppUser appUser = userRepository.findById(blogDTO.getId())
                .orElse(null);
        if (appUser == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error","User not found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }


        String pythonApiUrl = "http://127.0.0.1:5000/checkToxicity";
        RestTemplate restTemplate = new RestTemplate();
        Map<String, String> request = new HashMap<>();
        request.put("blogContent", blogDTO.getDescription());

        ToxicityResponse response = restTemplate.postForObject(pythonApiUrl, request, ToxicityResponse.class);

        if (response != null && response.getIsToxic()) {
            return new ResponseEntity<>(ApiResponse.create("error", "Blog contains inappropriate content", HttpStatus.OK.value(), HttpStatus.OK.toString()), HttpStatus.OK);
        }


        Blog blog = modelMapper.map(blogDTO, Blog.class);
        blog.setId(null);
        blog.setAppUser(appUser);
        blog.setCreatedAt(LocalDateTime.now());
        blog.setPublish(true);
        blogRepository.save(blog);

        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return new ResponseEntity<>(ApiResponse.create("Added","Blog added",statusCodeValue,statusCode), HttpStatus.OK);
    }

    public ResponseEntity<?> getBlogsByTypeAndTitle(String types, String title, Pageable pageable) {

        Page<Blog> pagedBlogs = blogRepository.findByTypeAndTitle(types, title, pageable);

        if (pagedBlogs.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Empty", "No blogs found", HttpStatus.NO_CONTENT.value(), HttpStatus.NO_CONTENT.toString()), HttpStatus.NO_CONTENT);
        }

        Page<BlogDTO> blogDTOs = pagedBlogs.map(blog -> {
            BlogDTO blogDTO = new BlogDTO();
            blogDTO.setTitle(blog.getTitle());
            blogDTO.setDescription(blog.getDescription());
            blogDTO.setCoverPictureUrl(blog.getCoverPictureUrl());
            blogDTO.setPublish(blog.getPublish());
            blogDTO.setTypes(blog.getTypes());
            blogDTO.setId(blog.getId());

            if (blog.getAppUser() != null) {
                blogDTO.setCreaterId(blog.getAppUser().getId());
                blogDTO.setAppuser_name(blog.getAppUser().getFirstName() + " " + blog.getAppUser().getLastName());
                blogDTO.setAppuser_photo(blog.getAppUser().getDp());
            }

            return blogDTO;
        });

        return new ResponseEntity<>(blogDTOs, HttpStatus.OK);
    }


    public ResponseEntity<?> getAllPublishedBlogs(String types, String title, Pageable pageable) {

        Page<Blog> pagedBlogs = blogRepository.findPublishedByTypeAndTitle(types, title, pageable);

        if (pagedBlogs.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Empty", "No blogs found", HttpStatus.NO_CONTENT.value(), HttpStatus.NO_CONTENT.toString()), HttpStatus.NO_CONTENT);
        }

        Page<BlogDTO> blogDTOs = pagedBlogs.map(blog -> {
            BlogDTO blogDTO = new BlogDTO();
            blogDTO.setTitle(blog.getTitle());
            blogDTO.setDescription(blog.getDescription());
            blogDTO.setCoverPictureUrl(blog.getCoverPictureUrl());
            blogDTO.setPublish(blog.getPublish());
            blogDTO.setTypes(blog.getTypes());
            blogDTO.setId(blog.getId());

            if (blog.getAppUser() != null) {
                blogDTO.setCreaterId(blog.getAppUser().getId());
                blogDTO.setAppuser_name(blog.getAppUser().getFirstName() + " " + blog.getAppUser().getLastName());
                blogDTO.setAppuser_photo(blog.getAppUser().getDp());
            }

            return blogDTO;
        });

        return new ResponseEntity<>(blogDTOs, HttpStatus.OK);
    }

    public ApiResponse updateBlog(Long blogId, BlogUpdateDTO blogUpdateDTO) {
        Blog blog = blogRepository.findById(blogId)
                .orElse(null);
        if (blog == null) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return ApiResponse.create("error", "Blog not found", statusCodeValue, statusCode);
        }

        // Update event fields if they are not null
        if (blogUpdateDTO.getTitle() != null) {
            blog.setTitle(blogUpdateDTO.getTitle());
        }
        if (blogUpdateDTO.getDescription() != null) {
            blog.setDescription(blogUpdateDTO.getDescription());
        }
        if (blogUpdateDTO.getCoverPictureUrl() != null) {
            blog.setCoverPictureUrl(blogUpdateDTO.getCoverPictureUrl());
        }

        if (blogUpdateDTO.getType() != null) {
            blog.setTypes(blogUpdateDTO.getType());
        }


        blogRepository.save(blog);

        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return ApiResponse.create("Done", "Blog Updated", statusCodeValue, statusCode);
    }

    public ResponseEntity<ApiResponse> updateBlogPublish(Long blogId, boolean publish) {
        Optional<Blog> blogOptional = blogRepository.findById(blogId);
        if (blogOptional.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("error", "Blog not found", HttpStatus.NOT_FOUND.value(), HttpStatus.NOT_FOUND.toString()), HttpStatus.NOT_FOUND);
        }

        Blog blog = blogOptional.get();
        blog.setPublish(publish);
        blogRepository.save(blog);

        return new ResponseEntity<>(ApiResponse.create("success", "Blog publish status updated", HttpStatus.OK.value(), HttpStatus.OK.toString()), HttpStatus.OK);
    }


    public ResponseEntity<?> getBlogsByAppUserId(Long appUserId, Pageable pageable) {

        Page<Blog> pagedBlogs = blogRepository.findByAppUserId(appUserId, pageable);

        if (pagedBlogs.isEmpty()) {
            return new ResponseEntity<>(ApiResponse.create("Empty", "No blogs found", HttpStatus.NO_CONTENT.value(), HttpStatus.NO_CONTENT.toString()), HttpStatus.NO_CONTENT);
        }

        Page<BlogDTO> blogDTOs = pagedBlogs.map(blog -> {
            BlogDTO blogDTO = new BlogDTO();
            blogDTO.setTitle(blog.getTitle());
            blogDTO.setDescription(blog.getDescription());
            blogDTO.setCoverPictureUrl(blog.getCoverPictureUrl());
            blogDTO.setPublish(blog.getPublish());
            blogDTO.setTypes(blog.getTypes());
            blogDTO.setId(blog.getId());

            if (blog.getAppUser() != null) {
                blogDTO.setCreaterId(blog.getAppUser().getId());
                blogDTO.setAppuser_name(blog.getAppUser().getFirstName() + " " + blog.getAppUser().getLastName());
                blogDTO.setAppuser_photo(blog.getAppUser().getDp());
            }

            return blogDTO;
        });

        return new ResponseEntity<>(blogDTOs, HttpStatus.OK);
    }



    public ApiResponse deleteBlog(Long blogId) {
        // Check if the blog exists
        Optional<Blog> existingBlog = blogRepository.findById(blogId);
        if (existingBlog.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return ApiResponse.create("error", "Blog not found", statusCodeValue, statusCode);
        }

        commentRepository.deleteByBlog_Id(blogId);

        // Delete the blog
        blogRepository.deleteById(blogId);

        // Return success response
        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return ApiResponse.create("success", "Blog deleted successfully", statusCodeValue, statusCode);
    }

}

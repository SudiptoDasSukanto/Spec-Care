package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.BlogType;
import com.javafest.userregistration.repository.BlogTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BlogTypeService {

    @Autowired
    private BlogTypeRepository blogTypeRepository;

    public BlogType addBlogType(BlogType blogType) {
        return blogTypeRepository.save(blogType);
    }

    public List<BlogType> getAllBlogTypes() {
        return blogTypeRepository.findAll();
    }

    public void deleteBlogType(Long id) {
        blogTypeRepository.deleteById(id);
    }
}

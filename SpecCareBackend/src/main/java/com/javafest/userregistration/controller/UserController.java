package com.javafest.userregistration.controller;


import com.javafest.userregistration.dto.ChangePasswordDTO;
import com.javafest.userregistration.dto.ProfileUpdateDTO;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.service.JWTServiceImpl;
import com.javafest.userregistration.service.UserServiceImpl;
import com.javafest.userregistration.utils.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/all")
@RequiredArgsConstructor
public class UserController {

    @Autowired
    private UserServiceImpl userService;

    @Autowired
    private JWTServiceImpl jwtService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id,
                                              @RequestBody ProfileUpdateDTO updateRequest,  HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            Integer statusCodeValue = HttpStatus.UNAUTHORIZED.value();
            String statusCode = HttpStatus.UNAUTHORIZED.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Invalid token",statusCodeValue,statusCode), HttpStatus.UNAUTHORIZED);         }

        String jwt = authHeader.substring(7);
        String extractedEmail = jwtService.extractUserName(jwt);
        Long extractedUserId = jwtService.extractUserId(jwt);

        // Check if the extracted ID matches the provided ID
        if (!id.equals(extractedUserId)) {
            Integer statusCodeValue = HttpStatus.UNAUTHORIZED.value();
            String statusCode = HttpStatus.UNAUTHORIZED.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Unauthorized",statusCodeValue,statusCode), HttpStatus.UNAUTHORIZED);
        }

        Optional<AppUser> appUserOptional = userRepository.findById(id);
        AppUser appUser = appUserOptional.get();

        if (!appUser.getEmail().equals(extractedEmail)) {
            Integer statusCodeValue = HttpStatus.UNAUTHORIZED.value();
            String statusCode = HttpStatus.UNAUTHORIZED.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Unauthorized",statusCodeValue,statusCode), HttpStatus.UNAUTHORIZED);
        }
        ApiResponse apiResponse = userService.updateUser(id, updateRequest.getAppUser(), updateRequest.getTherapist());

        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @PostMapping("/changePassword")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordDTO changePasswordDTo,HttpServletRequest request){


        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            Integer statusCodeValue = HttpStatus.UNAUTHORIZED.value();
            String statusCode = HttpStatus.UNAUTHORIZED.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Invalid token",statusCodeValue,statusCode), HttpStatus.UNAUTHORIZED);         }

        String jwt = authHeader.substring(7);
        String extractedEmail = jwtService.extractUserName(jwt);
        Long extractedUserId = jwtService.extractUserId(jwt);



        Optional<AppUser> optionalAppUser =userRepository.findByEmail(changePasswordDTo.getEmail());

        if(optionalAppUser.isEmpty()){
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error","No User found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }

        AppUser user = optionalAppUser.get();

        if (!user.getEmail().equals(extractedEmail)) {
            Integer statusCodeValue = HttpStatus.UNAUTHORIZED.value();
            String statusCode = HttpStatus.UNAUTHORIZED.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Unauthorized",statusCodeValue,statusCode), HttpStatus.UNAUTHORIZED);
        }

        if(!passwordEncoder.matches(changePasswordDTo.getOldPassword(),user.getPassword())){
            Integer statusCodeValue = HttpStatus.NOT_ACCEPTABLE.value();
            String statusCode = HttpStatus.NOT_ACCEPTABLE.toString();
            return new ResponseEntity<>(ApiResponse.create("error","Old password Not matched",statusCodeValue,statusCode), HttpStatus.NOT_ACCEPTABLE);
        }

        if(changePasswordDTo.getNewPassword().equals(changePasswordDTo.getConfirmPassword()) ){
            String newPassword = passwordEncoder.encode(changePasswordDTo.getNewPassword());
            user.setPassword(newPassword);
            userRepository.save(user);
            Integer statusCodeValue = HttpStatus.OK.value();
            String statusCode = HttpStatus.OK.toString();
            return new ResponseEntity<>(ApiResponse.create("Updated","new password updated",statusCodeValue,statusCode), HttpStatus.OK);
        }else{
            Integer statusCodeValue = HttpStatus.NOT_ACCEPTABLE.value();
            String statusCode = HttpStatus.NOT_ACCEPTABLE.toString();
            return new ResponseEntity<>(ApiResponse.create("error","newpassword and confirm password not matched",statusCodeValue,statusCode), HttpStatus.NOT_ACCEPTABLE);
        }


    }


}

package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.*;
import com.javafest.userregistration.entity.Admin;
import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.repository.AdminRepository;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.service.*;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.RegistrationResponse;
import com.javafest.userregistration.utils.SignUpResponse;
import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.javafest.userregistration.enums.Role;


import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;


@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    @Autowired
    private final AuthenticationServiceImpl authenticationService;

    @Autowired
    private OtpService otpService;

    @Autowired
    private ForgetPasswordService forgetPasswordService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private TherapistRepository therapistRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;


    @Autowired
    private EmailService emailService;

    @Autowired
    private UserServiceImpl userService;


    @PostMapping("/registerUser")
    public ResponseEntity<?> registerUser(@RequestBody UserSignUpDTO signUpRequest) throws MessagingException, IOException {
        RegistrationResponse response;
        response = authenticationService.signUp(signUpRequest, "USER");


        if (response.getResponse().haveError()) {
            SignUpResponse signUpResponse = new SignUpResponse();
            signUpResponse.setApiResponse(response.getResponse());
            signUpResponse.setStatusCodeValue(HttpStatus.BAD_REQUEST.value());
            signUpResponse.setStatusCode(HttpStatus.BAD_REQUEST.toString());

            return ResponseEntity.ok(signUpResponse);
        }
        userRepository.save(response.getUser());


        // Send the email with dynamic content
        String to = response.getUser().getEmail();
        String subject = "Welcome to Our Platform!";
        String userName = response.getUser().getFirstName();
        String des = "<p>Thank you for registering on our platform. We are excited to have you on board!</p>\n" +
                "        <p>Feel free to explore our services and let us know if you need any help.</p>\n" +
                "        <p>Best regards,<br>The Team</p>";
        emailService.sendHtmlEmail(to, subject, userName,des);

        SignUpResponse signUpResponse = new SignUpResponse();
        signUpResponse.setAppUser(response.getUser());
        signUpResponse.setApiResponse(response.getResponse());
        signUpResponse.setStatusCodeValue(HttpStatus.CREATED.value());
        signUpResponse.setStatusCode(HttpStatus.CREATED.toString());

        return ResponseEntity.ok(signUpResponse);
    }
    @PostMapping("/registerAdmin")
    public ResponseEntity<?> registerAdmin(@RequestBody UserSignUpDTO signUpRequest) throws MessagingException, IOException {
        RegistrationResponse response;
        String password = signUpRequest.getPassword();
        response = authenticationService.signUp(signUpRequest, "ADMIN");

            Admin admin = new Admin();
            admin.setAppUser(response.getUser());

            if (response.getResponse().haveError()) {
                SignUpResponse signUpResponse = new SignUpResponse();
                signUpResponse.setApiResponse(response.getResponse());
                signUpResponse.setStatusCodeValue(HttpStatus.BAD_REQUEST.value());
                signUpResponse.setStatusCode(HttpStatus.BAD_REQUEST.toString());

                return ResponseEntity.ok(signUpResponse);

            }
            userRepository.save(response.getUser());

            adminRepository.save(admin);

        // Send the email with dynamic content
        String to = response.getUser().getEmail();
        String subject = "Welcome to Our Platform!";
        String userName = response.getUser().getFirstName();
        String des = "<p>You are registered as a admin. Your Password is </p>" + password+
                "<p>Please change your password as soon as possible.</p>"+
                "<p>Thank you for registering on our platform. We are excited to have you on board!</p>\n" +
                "        <p>Feel free to explore our services and let us know if you need any help.</p>\n" +
                "        <p>Best regards,<br>The Team</p>";
        emailService.sendHtmlEmail(to, subject, userName,des);

        return ResponseEntity.ok(response.getResponse());

    }

    @PostMapping("/registerTherapist")
    public ResponseEntity<?> registerTherapist(@RequestBody TherapistSignUpDTO therapistSignUpDTO) throws MessagingException, IOException {

        UserSignUpDTO signUpRequest = modelMapper.map(therapistSignUpDTO.getAppUser(), UserSignUpDTO.class);

        RegistrationResponse response  = authenticationService.signUp(signUpRequest, "SPECIALIST");

        if(response.getResponse().haveError()){
            SignUpResponse signUpResponse = new SignUpResponse();
            signUpResponse.setApiResponse(response.getResponse());
            signUpResponse.setStatusCodeValue(HttpStatus.BAD_REQUEST.value());
            signUpResponse.setStatusCode(HttpStatus.BAD_REQUEST.toString());

            return ResponseEntity.ok(signUpResponse);
        }

        userRepository.save(response.getUser());

        therapistSignUpDTO.setAppUser(response.getUser());
        Therapist therapist =modelMapper.map(therapistSignUpDTO,Therapist.class);

        therapistRepository.save(therapist);


        // Send the email with dynamic content
        String to = response.getUser().getEmail();
        String subject = "Welcome to Our Platform!";
        String userName = response.getUser().getFirstName();
        String des = "<p>Thank you for registering on our platform. We are excited to have you on board!</p>\n" +
                "        <p>Feel free to explore our services and let us know if you need any help.</p>\n" +
                "        <p>Best regards,<br>The Team</p>";
        emailService.sendHtmlEmail(to, subject, userName,des);

        SignUpResponse signUpResponse = new SignUpResponse();
        signUpResponse.setAppUser(response.getUser());
        signUpResponse.setApiResponse(response.getResponse());
        signUpResponse.setStatusCodeValue(HttpStatus.CREATED.value());
        signUpResponse.setStatusCode(HttpStatus.CREATED.toString());

        return ResponseEntity.ok(signUpResponse);

    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody SignInRequest signInRequest){
        return ResponseEntity.ok(authenticationService.signIn(signInRequest));
    }


    @GetMapping("/getAllUsers")
    public ResponseEntity<Page<AppUser>> getAllUsers(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Role role,
            @PageableDefault(size = 10, page = 0) Pageable pageable) {
        return userService.getAllUsers(name, role, pageable);
    }
    @GetMapping("/findUser/{id}")
    public ResponseEntity<?> findUserById(@PathVariable Long id){


        Optional<AppUser> appUserOptional = userRepository.findById(id);
        if (appUserOptional.isEmpty()) {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("Error","Invalid token",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }

        AppUser appUser = appUserOptional.get();
        if(appUser.getRole() == Role.THERAPIST){
            Optional<Therapist> therapistOptional = therapistRepository.findByAppUser_Id(id);
            if(therapistOptional.isPresent()){
                Therapist therapist = therapistOptional.get();
                // Create response object by adding therapist data separately
                Map<String, Object> response = new HashMap<>();
                response.put("id", appUser.getId());
                response.put("firstName", appUser.getFirstName());
                response.put("lastName", appUser.getLastName());
                response.put("email", appUser.getEmail());
                response.put("dp", appUser.getDp());
                response.put("contactNo", appUser.getContactNo());
                response.put("accountVerified", appUser.isAccountVerified());
                response.put("role", appUser.getRole());

                Map<String, Object> therapistData = new HashMap<>();
                therapistData.put("id", therapist.getId());
                therapistData.put("bio", therapist.getBio());
                therapistData.put("expertise", therapist.getExpertise());
                therapistData.put("currentHospital", therapist.getCurrentHospital());
                therapistData.put("place", therapist.getPlace());
                therapistData.put("onlineFee", therapist.getOnlineFee());
                therapistData.put("offlineFee", therapist.getOfflineFee());
                therapistData.put("degrees", therapist.getDegrees());
                therapistData.put("registrationNumber", therapist.getRegistrationNumber());

                response.put("therapist", therapistData);

                return new ResponseEntity<>(response, HttpStatus.OK);
            }
        }

        return new ResponseEntity<>(appUser, HttpStatus.OK);

    }
    @PostMapping("/refresh")
    public ResponseEntity<JwtAuthenticationResponse> refresh(@RequestBody RefreshTokenRequest refreshTokenRequest){
        return ResponseEntity.ok(authenticationService.refreshToken(refreshTokenRequest));
    }

    @PostMapping("/forgetPassword/{email}")
    public ApiResponse forgetPassword(@PathVariable String email) throws MessagingException, IOException {
        return otpService.sendOtp(email);
    }

    @PostMapping("/verifyOtp")
    public ApiResponse verifyOtp(@RequestBody  OtpVerificationDTO  otpVerificationDTO) {
        return otpService.verifyOtp(otpVerificationDTO.getEmail(), otpVerificationDTO.getOtp());
    }

    @PostMapping("/changePassword")
    public ApiResponse changePassword(@RequestBody ChangePasswordDTO changePasswordDTO) throws MessagingException, IOException {
        return forgetPasswordService.changePassword(changePasswordDTO);
    }


}

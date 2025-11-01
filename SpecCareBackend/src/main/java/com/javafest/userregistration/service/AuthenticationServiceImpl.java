package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.LoginActivity;
import com.javafest.userregistration.enums.Role;
import com.javafest.userregistration.repository.LoginActivityRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.dto.JwtAuthenticationResponse;
import com.javafest.userregistration.dto.RefreshTokenRequest;
import com.javafest.userregistration.dto.SignInRequest;
import com.javafest.userregistration.dto.UserSignUpDTO;
import com.javafest.userregistration.utils.ApiResponse;
import com.javafest.userregistration.utils.RegistrationResponse;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    @Autowired
    private  AuthenticationManager authenticationManager;
    private final JWTServiceImpl jwtService;
    @Autowired
    private PasswordEncoder bcryptPasswordEncoder;

    @Autowired
    private LoginActivityRepository loginActivityRepository;

    @Autowired
    private ModelMapper modelMapper;
    public RegistrationResponse signUp(UserSignUpDTO signUpRequest, String roleType) {
        ApiResponse errorResponse = new ApiResponse();

        Integer statusCodeValue = HttpStatus.BAD_REQUEST.value();
        String statusCode = HttpStatus.BAD_REQUEST.toString();

        if (signUpRequest.getFirstName() == null || signUpRequest.getFirstName().trim().length() == 0)
            errorResponse = ApiResponse.create("error", "First Name can not be empty",statusCodeValue,statusCode);

        if (signUpRequest.getLastName() == null || signUpRequest.getLastName().trim().length() == 0)
            errorResponse = ApiResponse.create("error", "Last Name can not be empty",statusCodeValue,statusCode);

        if (signUpRequest.getEmail() == null || signUpRequest.getEmail().trim().length() == 0)
            errorResponse = ApiResponse.create("error", "Email can not be empty",statusCodeValue,statusCode);

        if (signUpRequest.getPassword() == null || signUpRequest.getPassword().trim().length() == 0)
            errorResponse = ApiResponse.create("error", "Password can not be empty",statusCodeValue,statusCode);

        if (userRepository.existsByEmail(signUpRequest.getEmail()))
            errorResponse = ApiResponse.create("error", "Email is already taken!",statusCodeValue,statusCode);

        if (!errorResponse.empty()) {
            return new RegistrationResponse(errorResponse, null);
        }

        String password = bcryptPasswordEncoder.encode(signUpRequest.getPassword());
        signUpRequest.setPassword(password);

        AppUser user = modelMapper.map(signUpRequest, AppUser.class);
        user.setAccountVerified(true);
        user.setBanned(false);

        if(roleType == "USER") user.setRole(Role.USER);
        else if(roleType == "ADMIN") user.setRole(Role.ADMIN);
        else user.setRole(Role.THERAPIST);
        statusCodeValue = HttpStatus.OK.value();
        statusCode = HttpStatus.OK.toString();
        return new RegistrationResponse(ApiResponse.create("create", "Sign up successful",statusCodeValue,statusCode), user);
    }

    public ResponseEntity<?> signIn(SignInRequest signInRequest){

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            signInRequest.getEmail(),
                            signInRequest.getPassword()));
        } catch (Exception e) {
            Integer statusCodeValue = HttpStatus.BAD_REQUEST.value();
            String statusCode = HttpStatus.BAD_REQUEST.toString();
            ApiResponse errorResponse = ApiResponse.create("error", "Invaild user email or password",statusCodeValue,statusCode);
            return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
        }
        Optional<AppUser> optionalAppUser = userRepository.findByEmail(signInRequest.getEmail());
        AppUser appUser = new AppUser();

        if (optionalAppUser.isPresent()) {
            appUser = optionalAppUser.get();
        } else {
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return new ResponseEntity<>(ApiResponse.create("error", "User not found",statusCodeValue,statusCode), HttpStatus.NOT_FOUND);
        }


        var jwt = jwtService.generateToken(appUser);
        //System.out.println(appUser);
        var refreshToken = jwtService.generateRefreshToken(new HashMap<>(), appUser);

        JwtAuthenticationResponse jwtAuthenticationResponse =
                new JwtAuthenticationResponse();
        jwtAuthenticationResponse.setToken(jwt);
        jwtAuthenticationResponse.setRefreshToken(refreshToken);
        jwtAuthenticationResponse.setAppUser(appUser);

        LoginActivity loginActivity = new LoginActivity();
        loginActivity.setUser(appUser);
        loginActivityRepository.save(loginActivity);

        return new ResponseEntity<>(jwtAuthenticationResponse,HttpStatus.OK);
    }

    public boolean checkBan(String email) {
        Optional<AppUser> optionalAppUser = userRepository.findByEmail(email);
        AppUser user = optionalAppUser.get();

        return user.isBanned();
    }


    public JwtAuthenticationResponse refreshToken(RefreshTokenRequest refreshTokenRequest){
        String userEmail = jwtService.extractUserName(refreshTokenRequest.getToken());
        Long userId = jwtService.extractUserId(refreshTokenRequest.getToken());
        AppUser user = userRepository.findByEmail(userEmail).orElseThrow();

        if(jwtService.isTokenValid(refreshTokenRequest.getToken(), user,userId)){
            var jwt = jwtService.generateToken(user);


            JwtAuthenticationResponse jwtAuthenticationResponse =
                    new JwtAuthenticationResponse();
            jwtAuthenticationResponse.setToken(jwt);
            jwtAuthenticationResponse.setRefreshToken(refreshTokenRequest.getToken());

            return jwtAuthenticationResponse;
        }
        return null;
    }
}

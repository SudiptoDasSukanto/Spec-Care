package com.javafest.userregistration.service;

import com.javafest.userregistration.entity.AppUser;
import com.javafest.userregistration.entity.Therapist;
import com.javafest.userregistration.enums.Role;
import com.javafest.userregistration.repository.TherapistRepository;
import com.javafest.userregistration.repository.UserRepository;
import com.javafest.userregistration.utils.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;
    private final TherapistRepository therapistRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AppUser appUser = userRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("User Not Found !!!"));

        return new User(appUser.getEmail(), appUser.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority(appUser.getRole().name())));
    }

    public ApiResponse updateUser(Long userId, AppUser updatedAppUser, Therapist updatedTherapist){
        AppUser existingAppUser = userRepository.findById(userId)
                .orElse(null);
        if(existingAppUser==null){
            Integer statusCodeValue = HttpStatus.NOT_FOUND.value();
            String statusCode = HttpStatus.NOT_FOUND.toString();
            return ApiResponse.create("error", "User not found",statusCodeValue,statusCode);
        }
        Role role = existingAppUser.getRole();

        if(updatedAppUser!=null){
            if (updatedAppUser.getFirstName() != null) {
                existingAppUser.setFirstName(updatedAppUser.getFirstName());
            }
            if (updatedAppUser.getLastName() != null) {
                existingAppUser.setLastName(updatedAppUser.getLastName());
            }
//            if (updatedAppUser.getPassword() != null) {
//                existingAppUser.setPassword(updatedAppUser.getPassword());
//            }
            if (updatedAppUser.getDp() != null) {
                existingAppUser.setDp(updatedAppUser.getDp());
            }
            if (updatedAppUser.getContactNo() != null) {
                existingAppUser.setContactNo(updatedAppUser.getContactNo());
            }
            if (updatedAppUser.getHeight() != null) {
                existingAppUser.setHeight(updatedAppUser.getHeight());
            }
            if (updatedAppUser.getWeight() != null) {
                existingAppUser.setWeight(updatedAppUser.getWeight());
            }
            if (updatedAppUser.getBirthOfdate() != null) {
                existingAppUser.setBirthOfdate(updatedAppUser.getBirthOfdate());
            }
            if (updatedAppUser.getBloodType() != null) {
                existingAppUser.setBloodType(updatedAppUser.getBloodType());
            }
            userRepository.save(existingAppUser);
        }

        if(role == Role.THERAPIST && updatedTherapist!=null){
            Therapist existingTherapist = therapistRepository.findByAppUser_Id(userId)
                    .orElse(null);
            if (updatedTherapist.getBio() != null) {
                existingTherapist.setBio(updatedTherapist.getBio());
            }
            if (updatedTherapist.getCurrentHospital() != null) {
                existingTherapist.setCurrentHospital(updatedTherapist.getCurrentHospital());
            }
            if (updatedTherapist.getExpertise() != null) {
                existingTherapist.setExpertise(updatedTherapist.getExpertise());
            }
            if (updatedTherapist.getPlace() != null) {
                existingTherapist.setPlace(updatedTherapist.getPlace());
            }
            if (updatedTherapist.getDegrees() != null) {
                existingTherapist.setDegrees(updatedTherapist.getDegrees());
            }
            if (updatedTherapist.getOnlineFee() != null) {
                existingTherapist.setOnlineFee(updatedTherapist.getOnlineFee());
            }
            if (updatedTherapist.getOfflineFee() != null) {
                existingTherapist.setOfflineFee(updatedTherapist.getOfflineFee());
            }
            System.out.println("Whats wrong"+ existingTherapist + updatedTherapist);
            therapistRepository.save(existingTherapist);
        }

        Integer statusCodeValue = HttpStatus.OK.value();
        String statusCode = HttpStatus.OK.toString();
        return  ApiResponse.create("Done","AppUser Updated",statusCodeValue,statusCode);

    }

    public ResponseEntity<Page<AppUser>> getAllUsers(String name, Role role, Pageable pageable) {
        Page<AppUser> users = userRepository.findAllByNameAndRole(name, role, pageable);
        return new ResponseEntity<>(users, HttpStatus.OK);

    }
}

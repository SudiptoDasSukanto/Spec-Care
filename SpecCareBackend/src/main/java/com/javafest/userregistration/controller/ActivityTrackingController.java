package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.DailyCollectionIncome;
import com.javafest.userregistration.dto.DailyLoginCount;
import com.javafest.userregistration.service.ActivityTrackingService;
import com.javafest.userregistration.service.SSLCommerzPaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class ActivityTrackingController {

    @Autowired
    private ActivityTrackingService activityTrackingService;


    @GetMapping("/activitiesLast7Days")
    public ResponseEntity<?> getUniqueLoginsLast7Days() {
        List<DailyLoginCount> loginsLast7Days = activityTrackingService.getUniqueLoginsForLast7Days();
        return ResponseEntity.ok(loginsLast7Days);
    }

    @GetMapping("/last7days-income")
    public ResponseEntity<?> getLast7DaysIncome() {
        List<DailyCollectionIncome> incomeForLast7Days = activityTrackingService.getTotalIncomeForLast7Days();
        return ResponseEntity.ok(incomeForLast7Days);
    }

}

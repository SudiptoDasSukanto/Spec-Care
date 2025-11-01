package com.javafest.userregistration.controller;

import com.javafest.userregistration.dto.StatisticsDTO;
import com.javafest.userregistration.dto.StatisticsDTO;
import com.javafest.userregistration.service.StatisticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
        RequestMethod.DELETE})
@RestController
@RequestMapping("/auth")
public class StatisticsController {

    @Autowired
    private StatisticsService statisticsService;


    @GetMapping("/allStat")
    public ResponseEntity<List<StatisticsDTO>> getStatistics() {
        List<StatisticsDTO> statistics = statisticsService.getStatistics();
        return ResponseEntity.ok(statistics);
    }

    @GetMapping("/{appUserId}/therapistIncome")
    public Long getTotalIncomeByAppUserId(@PathVariable Long appUserId) {
        return statisticsService.calculateTotalIncomeByAppUserId(appUserId);
    }
}

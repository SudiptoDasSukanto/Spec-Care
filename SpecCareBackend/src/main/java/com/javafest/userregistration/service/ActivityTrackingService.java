package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.DailyCollectionIncome;
import com.javafest.userregistration.dto.DailyLoginCount;
import com.javafest.userregistration.entity.DailyCollection;
import com.javafest.userregistration.entity.PaymentTransaction;
import com.javafest.userregistration.repository.DailyCollectionRepository;
import com.javafest.userregistration.repository.LoginActivityRepository;
import com.javafest.userregistration.repository.PaymentTransactionRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ActivityTrackingService {

    @Autowired
    private LoginActivityRepository loginActivityRepository;
    @Autowired
    private PaymentTransactionRepository paymentTransactionRepository;

    @Autowired
    private DailyCollectionRepository dailyCollectionRepository;

    public List<DailyLoginCount> getUniqueLoginsForLast7Days() {
        LocalDate today = LocalDate.now();
        LocalDate sevenDaysAgo = today.minusDays(6);

        // Fetch the actual login counts from the repository
        List<DailyLoginCount> loginCounts = loginActivityRepository.countUniqueLoginsByDateRange(sevenDaysAgo, today);

        // Create a map from the result, keyed by the date
        Map<LocalDate, Long> loginCountMap = loginCounts.stream()
                .collect(Collectors.toMap(DailyLoginCount::getDate, DailyLoginCount::getUniqueLogins));

        // Create a list of DailyLoginCount for all 7 days
        List<DailyLoginCount> completeLoginCounts = new ArrayList<>();
        for (LocalDate date = sevenDaysAgo; !date.isAfter(today); date = date.plusDays(1)) {
            // If no login count exists for this date, set count to 0
            long logins = loginCountMap.getOrDefault(date, 0L);
            completeLoginCounts.add(new DailyLoginCount(date, logins));
        }

        return completeLoginCounts;
    }


    public List<DailyCollectionIncome> getTotalIncomeForLast7Days() {
        LocalDate today = LocalDate.now();
        LocalDate sevenDaysAgo = today.minusDays(6);

        // Fetch the actual income from the repository
        List<DailyCollectionIncome> incomeData = paymentTransactionRepository.findIncomeByDateRange(sevenDaysAgo, today);

        // Create a map from the result, keyed by the date
        Map<LocalDate, Double> incomeMap = incomeData.stream()
                .collect(Collectors.toMap(DailyCollectionIncome::getDate, DailyCollectionIncome::getTotalIncome));

        // Create a list of DailyCollectionIncome for all 7 days
        List<DailyCollectionIncome> completeIncomeData = new ArrayList<>();
        for (LocalDate date = sevenDaysAgo; !date.isAfter(today); date = date.plusDays(1)) {
            // If no income exists for this date, set totalIncome to 0
            double totalIncome = incomeMap.getOrDefault(date, 0.0);
            completeIncomeData.add(new DailyCollectionIncome(date, totalIncome));
        }

        return completeIncomeData;
    }


}

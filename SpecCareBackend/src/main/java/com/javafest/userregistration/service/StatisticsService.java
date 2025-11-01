package com.javafest.userregistration.service;

import com.javafest.userregistration.dto.StatisticsDTO;
import com.javafest.userregistration.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class StatisticsService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private BlogRepository blogRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SessionRepository sessionRepository;

    public List<StatisticsDTO> getStatistics() {
        StatisticsDTO totalEvents = new StatisticsDTO("Total Events", eventRepository.count());
        StatisticsDTO totalBlogs = new StatisticsDTO("Total Blogs", blogRepository.count());
        StatisticsDTO totalTherapists = new StatisticsDTO("Total Therapists", therapistRepository.count());
        StatisticsDTO totalUsers = new StatisticsDTO("Total Users", userRepository.count());

        return Arrays.asList(totalEvents, totalBlogs, totalTherapists, totalUsers);
    }

    public Long calculateTotalIncomeByAppUserId(Long appUserId) {
        return sessionRepository.getTotalIncomeByAppUserId(appUserId);
    }

}

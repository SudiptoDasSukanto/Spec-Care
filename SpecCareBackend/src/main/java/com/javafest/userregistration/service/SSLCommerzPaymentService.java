package com.javafest.userregistration.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.javafest.userregistration.entity.*;
import com.javafest.userregistration.repository.DailyCollectionRepository;
import com.javafest.userregistration.repository.PaymentTransactionRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.*;

@Service
public class SSLCommerzPaymentService {

    @Value("${sslcommerz.store_id}")
    private String storeId;

    @Value("${sslcommerz.store_password}")
    private String storePassword;

    @Value("${sslcommerz.initiate_url}")
    private String initiateUrl;

    @Value("${sslcommerz.validate_url}")
    private String validateUrl;

    @Value("${sslcommerz.success_url_session}")
    private String success_url_session;

    @Value("${sslcommerz.success_url_event}")
    private String success_url_event;

    @Value("${sslcommerz.fail_url}")
    private String failUrl;

    @Value("${sslcommerz.cancel_url}")
    private String cancelUrl;

    @Autowired
    private PaymentTransactionRepository paymentTransactionRepository;

    @Autowired
    private DailyCollectionRepository dailyCollectionRepository;

    private final RestTemplate restTemplate = new RestTemplate();

    // 1. Initiate Payment
    public String initiatePaymentForSession(Session session, Long amount, AppUser patient) {


        String transactionId = UUID.randomUUID().toString();

        PaymentTransaction paymentTransaction = new PaymentTransaction();
        paymentTransaction.setTransactionId(transactionId);
        paymentTransaction.setSession(session);
        paymentTransaction.setUser(patient);
        paymentTransaction.setStatus("PENDING");  // Initially set to pending
        paymentTransactionRepository.save(paymentTransaction);

        MultiValueMap<String, String> requestData = new LinkedMultiValueMap<>();
        requestData.add("store_id", storeId);
        requestData.add("store_passwd", storePassword);
        requestData.add("total_amount", String.valueOf(amount));
        requestData.add("currency", "BDT");
        requestData.add("tran_id", transactionId); // Unique transaction ID
        requestData.add("success_url", success_url_session);
        requestData.add("fail_url", failUrl);
        requestData.add("cancel_url", cancelUrl);
        requestData.add("ipn_url", "http://localhost:3030/ipn");
        requestData.add("shipping_method", "Courier");
        requestData.add("product_name", "Computer.");
        requestData.add("product_category", "Electronic");
        requestData.add("product_profile", "general");
        requestData.add("cus_name", patient.getFirstName() + " " + patient.getLastName());
        requestData.add("cus_email", patient.getEmail());
        requestData.add("cus_add1", "Dhaka");
        requestData.add("cus_add2", "Dhaka");
        requestData.add("cus_city", "Dhaka");
        requestData.add("cus_state", "Dhaka");
        requestData.add("cus_postcode", "1000");
        requestData.add("cus_country", "Bangladesh");
        requestData.add("cus_phone", patient.getContactNo());
        requestData.add("cus_fax", "01711111111");
        requestData.add("ship_name", patient.getFirstName() + " " + patient.getLastName());
        requestData.add("ship_add1", "Dhaka");
        requestData.add("ship_add2", "Dhaka");
        requestData.add("ship_city", "Dhaka");
        requestData.add("ship_state", "Dhaka");
        requestData.add("ship_postcode", "1000");
        requestData.add("ship_country", "Bangladesh");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(requestData, headers);

        ResponseEntity<Map> response = restTemplate.exchange(initiateUrl, HttpMethod.POST, entity, Map.class);
        if (response.getStatusCode().is2xxSuccessful()) {
            Map<String, Object> responseBody = response.getBody();
            return (String) responseBody.get("GatewayPageURL"); // This URL redirects to the payment gateway
        } else {
            throw new RuntimeException("Failed to initiate payment. Status code: " + response.getStatusCode());
        }
    }


    public String initiatePaymentForEvent(EventRegistration eventRegistration, Double amount, AppUser user) {


        String transactionId = UUID.randomUUID().toString();

        PaymentTransaction paymentTransaction = new PaymentTransaction();
        paymentTransaction.setTransactionId(transactionId);
        paymentTransaction.setEventRegistration(eventRegistration);
        paymentTransaction.setUser(user);
        paymentTransaction.setStatus("PENDING");  // Initially set to pending
        paymentTransactionRepository.save(paymentTransaction);


        MultiValueMap<String, String> requestData = new LinkedMultiValueMap<>();
        requestData.add("store_id", storeId);
        requestData.add("store_passwd", storePassword);
        requestData.add("total_amount", String.valueOf(amount));
        requestData.add("currency", "BDT");
        requestData.add("tran_id", transactionId); // Unique transaction ID
        requestData.add("success_url", success_url_event);
        requestData.add("fail_url", failUrl);
        requestData.add("cancel_url", cancelUrl);
        requestData.add("ipn_url", "http://localhost:3030/ipn");
        requestData.add("shipping_method", "Courier");
        requestData.add("product_name", "Computer.");
        requestData.add("product_category", "Electronic");
        requestData.add("product_profile", "general");
        requestData.add("cus_name", user.getFirstName() + " " + user.getLastName());
        requestData.add("cus_email", user.getEmail());
        requestData.add("cus_add1", "Dhaka");
        requestData.add("cus_add2", "Dhaka");
        requestData.add("cus_city", "Dhaka");
        requestData.add("cus_state", "Dhaka");
        requestData.add("cus_postcode", "1000");
        requestData.add("cus_country", "Bangladesh");
        requestData.add("cus_phone", user.getContactNo());
        requestData.add("cus_fax", "01711111111");
        requestData.add("ship_name", user.getFirstName() + " " + user.getLastName());
        requestData.add("ship_add1", "Dhaka");
        requestData.add("ship_add2", "Dhaka");
        requestData.add("ship_city", "Dhaka");
        requestData.add("ship_state", "Dhaka");
        requestData.add("ship_postcode", "1000");
        requestData.add("ship_country", "Bangladesh");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(requestData, headers);

        ResponseEntity<Map> response = restTemplate.exchange(initiateUrl, HttpMethod.POST, entity, Map.class);
        if (response.getStatusCode().is2xxSuccessful()) {
            Map<String, Object> responseBody = response.getBody();
            return (String) responseBody.get("GatewayPageURL"); // This URL redirects to the payment gateway
        } else {
            throw new RuntimeException("Failed to initiate payment. Status code: " + response.getStatusCode());
        }
    }

    // 2. Validate Payment
    public boolean validatePayment(String transactionId) {
        String url = validateUrl + "?val_id=" + transactionId + "&store_id=" + storeId + "&store_passwd=" + storePassword;

        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);

        if (response.getStatusCode().is2xxSuccessful()) {
            Map<String, Object> responseBody = response.getBody();
            String status = (String) responseBody.get("status");
            System.out.println(status);
            return "VALID".equalsIgnoreCase(status);
        } else {
            throw new RuntimeException("Failed to validate payment. Status code: " + response.getStatusCode());
        }
    }

}

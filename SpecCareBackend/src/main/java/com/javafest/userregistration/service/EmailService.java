package com.javafest.userregistration.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    // Read HTML template and send email with modified content
    public void sendHtmlEmail(String to, String subject, String userName, String des) throws MessagingException, IOException {
        // Read the HTML file from resources
        String htmlTemplate = new String(Files.readAllBytes(Paths.get("src/main/resources/welcomeEmail.html")));

        // Replace placeholders like {{name}} with actual values
        String htmlContent = htmlTemplate
                .replace("{{name}}", userName)
                .replace("{{Des}}", des);


        // Create the MimeMessage
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(htmlContent, true); // 'true' indicates HTML
        helper.setFrom("sukantodas302@gmail.com");

        // Add inline logo (optional)
        ClassPathResource logo = new ClassPathResource("Images/logo.png");
        helper.addInline("logo", logo);

        // Send the email
        mailSender.send(message);
    }
}

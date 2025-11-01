package com.javafest.userregistration.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "login_activity")
public class LoginActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private AppUser user;  // Reference to the user who logged in

    private LocalDateTime loginTime;  // Timestamp when the user logged in

    @PrePersist
    protected void onCreate() {
        this.loginTime = LocalDateTime.now();  // Automatically set login time on insert
    }
}

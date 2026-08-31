package com.java.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long activityId;

    private String activityName;
    private String activityDescription;

    private String activityType;

    private String activityState;
    private String activityCity;
    private String activityAddress;

    private Double price;
    private String duration;

    private String contactNumber;
    private String facilities;
    private String activityImage;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
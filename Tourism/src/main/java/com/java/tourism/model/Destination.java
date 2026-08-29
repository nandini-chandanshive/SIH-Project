package com.java.tourism.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Destination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long destinationId;

    private String destinationName;
    private String destinationDescription;
    private String destinationState;
    private String destinationCity;
    private String destinationDistrict;
   // private Category destinationCategory;
    private String bestTime;
    private LocalTime openingTime;
    private LocalTime closingTime;
    private String destinationAddress;
    // image
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String nearestAirport;
    private String nearestRailwayStation;
    private String nearestBusStation;
    private String howToReach;
    private String famousFor;
    private String thingsToDO;
    private String facilities;
    private String safetyInformation;
    private String emergencyContact;

}

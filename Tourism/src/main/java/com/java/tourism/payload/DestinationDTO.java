package com.java.tourism.payload;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DestinationDTO {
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

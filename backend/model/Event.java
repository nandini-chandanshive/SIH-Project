package com.java.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;


@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Event {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long eventId;

    private String eventName;
    private String eventDescription;

    private String eventType;

    private String eventState;
    private String eventCity;
    private String eventDistrict;
    private String eventVenue;
    private String eventAddress;

    private LocalDate eventDate;
    private LocalTime startTime;
    private LocalTime endTime;

    private String organizer;
    private String contactNumber;
    private String email;

    private boolean registrationRequired;
    private String registrationLink;

    private String eventImage;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

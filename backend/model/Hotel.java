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
public class Hotel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long hotelId;

    private String hotelName;
    private String hotelDescription;
    private String hotelState;
    private String hotelCity;
    private String hotelAddress;

    private Double pricePerNight;
    private Double rating;

    private String contactNumber;
    private String email;

    private String facilities;
    private String hotelImage;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

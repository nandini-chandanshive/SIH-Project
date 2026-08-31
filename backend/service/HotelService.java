package com.java.backend.service;

import com.java.backend.model.Hotel;

import java.util.List;

public interface HotelService {
    Hotel createHotel(Hotel hotel);
    List<Hotel> getAllHotels();
    Hotel getHotelById(Long id);
    Hotel updateHotel(Long id, Hotel hotel);
    void deleteHotel(Long id);
    }


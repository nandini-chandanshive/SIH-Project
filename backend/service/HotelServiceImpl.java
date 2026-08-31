package com.java.backend.service;

import com.java.backend.model.Hotel;
import com.java.backend.repositories.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class HotelServiceImpl implements HotelService{

        @Autowired
        private HotelRepository hotelRepository;

        @Override
        public Hotel createHotel(Hotel hotel) {
            hotel.setCreatedAt(LocalDateTime.now());
            hotel.setUpdatedAt(LocalDateTime.now());

            return hotelRepository.save(hotel);
        }

        @Override
        public List<Hotel> getAllHotels() {
            return hotelRepository.findAll();
        }

        @Override
        public Hotel getHotelById(Long id) {
            return hotelRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Hotel not found"));
        }

        @Override
        public Hotel updateHotel(Long id, Hotel hotel) {

            Hotel existing = hotelRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Hotel not found"));

            existing.setHotelName(hotel.getHotelName());
            existing.setHotelDescription(hotel.getHotelDescription());
            existing.setHotelState(hotel.getHotelState());
            existing.setHotelCity(hotel.getHotelCity());
            existing.setHotelAddress(hotel.getHotelAddress());

            existing.setPricePerNight(hotel.getPricePerNight());
            existing.setRating(hotel.getRating());

            existing.setContactNumber(hotel.getContactNumber());
            existing.setEmail(hotel.getEmail());

            existing.setFacilities(hotel.getFacilities());
            existing.setHotelImage(hotel.getHotelImage());

            existing.setUpdatedAt(LocalDateTime.now());

            return hotelRepository.save(existing);
        }

        @Override
        public void deleteHotel(Long id) {
            hotelRepository.deleteById(id);
        }
    }


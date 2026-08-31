package com.java.backend.service;

import com.java.backend.exception.APIException;
import com.java.backend.exception.ResourceNotFoundException;
import com.java.backend.model.Destination;
import com.java.backend.repositories.CategoryRepository;
import com.java.backend.repositories.DestinationRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
public class DestinationServiceImpl implements DestinationService {
    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public Destination createDestination(Destination destination) {
        Destination existingDestinatipon = destinationRepository.findByDestinationName(destination.getDestinationName());
        if (existingDestinatipon != null)
            throw new APIException("Destination already exisits by the name: " + destination.getDestinationName());
        destination.setCreatedAt(LocalDateTime.now());
        destination.setUpdatedAt(LocalDateTime.now());
        destinationRepository.save(destination);
        return destination;
    }

    @Override
    public List<Destination> getAllDestinations() {
        List<Destination> destinations = destinationRepository.findAll();
        return destinations;
    }

    @Override
    public Destination updateDestination(Destination destination, Long destinationId) {
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination", "destinationId", destinationId));

        existingDestination.setDestinationName(destination.getDestinationName());
        existingDestination.setDestinationDescription(destination.getDestinationDescription());
        existingDestination.setDestinationState(destination.getDestinationState());
        existingDestination.setDestinationCity(destination.getDestinationCity());
        existingDestination.setDestinationDistrict(destination.getDestinationDistrict());
        existingDestination.setBestTime(destination.getBestTime());
        existingDestination.setOpeningTime(destination.getOpeningTime());
        existingDestination.setClosingTime(destination.getClosingTime());
        existingDestination.setDestinationAddress(destination.getDestinationAddress());
        existingDestination.setNearestAirport(destination.getNearestAirport());
        existingDestination.setNearestRailwayStation(destination.getNearestRailwayStation());
        existingDestination.setNearestBusStation(destination.getNearestBusStation());
        existingDestination.setHowToReach(destination.getHowToReach());
        existingDestination.setFamousFor(destination.getFamousFor());
        existingDestination.setThingsToDO(destination.getThingsToDO());
        existingDestination.setFacilities(destination.getFacilities());
        existingDestination.setSafetyInformation(destination.getSafetyInformation());
        existingDestination.setEmergencyContact(destination.getEmergencyContact());
        existingDestination.setUpdatedAt(LocalDateTime.now());

        destinationRepository.save(existingDestination);

        return destinationRepository.save(existingDestination);
    }

    @Override
    public void deleteDestination(Long destinationId) {
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination", "destinationId", destinationId));
        destinationRepository.delete(existingDestination);
    }

    @Override
    public Destination getDestinationById(Long destinationId) {
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new ResourceNotFoundException("Destination", "destinationId", destinationId));
        return existingDestination;
    }
}

package com.java.backend.service;

import com.java.backend.model.Destination;

import java.util.List;

public interface DestinationService {
    Destination createDestination(Destination destination);
    List<Destination> getAllDestinations();
    Destination updateDestination(Destination destination,Long destinationId);
    void deleteDestination(Long destinationId);
    Destination getDestinationById(Long destinationId);
}

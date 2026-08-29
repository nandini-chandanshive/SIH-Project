package com.java.tourism.service;

import com.java.tourism.payload.DestinationDTO;
import com.java.tourism.payload.DestinationResponse;

public interface DestinationService {
    DestinationDTO createDestination(DestinationDTO destinationDTO);
    DestinationResponse getAllDestinations(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
    DestinationDTO updateDestination(DestinationDTO destinationDTO,Long destinationId);
    DestinationDTO deleteDestination(Long destinationId);
    DestinationDTO getDestinationById(Long destinationId);
}

package com.java.tourism.service;

import com.java.tourism.exceptions.APIException;
import com.java.tourism.exceptions.ResourceNotFoundException;
import com.java.tourism.model.Destination;
import com.java.tourism.payload.DestinationDTO;
import com.java.tourism.payload.DestinationResponse;
import com.java.tourism.repositories.DestinationRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
public class DestinationServiceImpl implements DestinationService{
    @Autowired
    private DestinationRepository destinationRepository;

    @Autowired
    private ModelMapper modelMapper;
    @Override
    public DestinationDTO createDestination(DestinationDTO destinationDTO) {
        Destination destination = modelMapper.map(destinationDTO,Destination.class);
        Destination existingDestination = destinationRepository.findByDestinationName(destination.getDestinationName());
        if(existingDestination != null)
            throw  new APIException("The destination already exists");
        Destination savedDestination = destinationRepository.save(destination);
        return modelMapper.map(savedDestination,DestinationDTO.class);
    }

    @Override
    public DestinationResponse getAllDestinations(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber,pageSize,sortByAndOrder);
        Page<Destination> destinationPage = destinationRepository.findAll(pageDetails);
        List<Destination> destinations = destinationPage.getContent();

        if(destinations.isEmpty())
            throw new APIException("Destination not created till now");
        List<DestinationDTO> destinationDTOS = destinations.stream()
                .map(destination->modelMapper.map(destination,DestinationDTO.class)).toList();

        DestinationResponse destinationResponse = new DestinationResponse();
        destinationResponse.setContent(destinationDTOS);
        destinationResponse.setPageNumber(destinationPage.getNumber());
        destinationResponse.setPageSize(destinationPage.getSize());
        destinationResponse.setTotalElements(destinationPage.getTotalElements());
        destinationResponse.setTotalPages(destinationPage.getTotalPages());
        destinationResponse.setLastPage(destinationPage.isLast());
        return destinationResponse;
    }

    @Override
    public DestinationDTO updateDestination(DestinationDTO destinationDTO, Long destinationId) {
        Destination destination = modelMapper.map(destinationDTO,Destination.class);
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(()->new ResourceNotFoundException("Destination","destinationId",destinationId));

            existingDestination.setDestinationName(destinationDTO.getDestinationName());
            existingDestination.setDestinationDescription(destinationDTO.getDestinationDescription());
            existingDestination.setDestinationState(destinationDTO.getDestinationState());
            existingDestination.setDestinationCity(destinationDTO.getDestinationCity());
            existingDestination.setDestinationDistrict(destinationDTO.getDestinationDistrict());
            existingDestination.setBestTime(destinationDTO.getBestTime());
            existingDestination.setOpeningTime(destinationDTO.getOpeningTime());
            existingDestination.setClosingTime(destinationDTO.getClosingTime());
            existingDestination.setDestinationAddress(destinationDTO.getDestinationAddress());
            existingDestination.setNearestAirport(destinationDTO.getNearestAirport());
            existingDestination.setNearestRailwayStation(destinationDTO.getNearestRailwayStation());
            existingDestination.setNearestBusStation(destinationDTO.getNearestBusStation());
            existingDestination.setHowToReach(destinationDTO.getHowToReach());
            existingDestination.setFamousFor(destinationDTO.getFamousFor());
            existingDestination.setThingsToDO(destinationDTO.getThingsToDO());
            existingDestination.setFacilities(destinationDTO.getFacilities());
            existingDestination.setSafetyInformation(destinationDTO.getSafetyInformation());
            existingDestination.setEmergencyContact(destinationDTO.getEmergencyContact());
            existingDestination.setUpdatedAt(LocalDateTime.now());

            destinationRepository.save(existingDestination);
            return modelMapper.map(existingDestination,DestinationDTO.class);
        }

    @Override
    public DestinationDTO deleteDestination(Long destinationId) {
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(()->new ResourceNotFoundException("Destination","destinationId",destinationId));
        destinationRepository.delete(existingDestination);
        return modelMapper.map(existingDestination,DestinationDTO.class);
    }

    @Override
    public DestinationDTO getDestinationById(Long destinationId) {
        Destination existingDestination = destinationRepository.findById(destinationId)
                .orElseThrow(()->new ResourceNotFoundException("Destination","destinationId",destinationId));
        return modelMapper.map(existingDestination,DestinationDTO.class);
    }

}




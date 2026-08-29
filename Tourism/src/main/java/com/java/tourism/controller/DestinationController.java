package com.java.tourism.controller;

import com.java.tourism.config.AppConstants;
import com.java.tourism.payload.DestinationDTO;
import com.java.tourism.payload.DestinationResponse;
import com.java.tourism.repositories.DestinationRepository;
import com.java.tourism.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;



@RestController
public class DestinationController {
    @Autowired
    private DestinationService destinationService;
    @Autowired
    private DestinationRepository destinationRepository;

    @PostMapping("/api/destination")
    public ResponseEntity<DestinationDTO> createDestination(@RequestBody DestinationDTO destinationDTO) {
        DestinationDTO createdDestinationDTO = destinationService.createDestination(destinationDTO);
        return new ResponseEntity<>(createdDestinationDTO, HttpStatus.CREATED);
    }

    @GetMapping("/api/destination")
    public ResponseEntity<DestinationResponse> getAllDestinations(
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_DESTINATION_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_DIR, required = false) String sortOrder
    ) {
        DestinationResponse destinationResponse = destinationService.getAllDestinations(pageNumber, pageSize, sortBy, sortOrder);
        return new ResponseEntity<>(destinationResponse, HttpStatus.OK);
    }

    @PutMapping("api/destination/{destinationId}")
    public ResponseEntity<DestinationDTO> updateDestination(@RequestBody DestinationDTO destinationDTO, @PathVariable Long destinationId) {
        DestinationDTO updateDestinationDTO = destinationService.updateDestination(destinationDTO, destinationId);
        return new ResponseEntity<>(updateDestinationDTO, HttpStatus.OK);
    }

    @DeleteMapping("api/destination/{destinationId}")
    public ResponseEntity<DestinationDTO> deleteDestination(@PathVariable Long destinationId) {
        DestinationDTO deletedDestinationDTO = destinationService.deleteDestination(destinationId);
        return new ResponseEntity<>(deletedDestinationDTO, HttpStatus.OK);
    }

    @GetMapping("/api/destination/{destinationId}")
    public ResponseEntity<DestinationDTO> getDestiantionById(@PathVariable Long destinationId) {
        DestinationDTO DestinationDTO = destinationService.getDestinationById(destinationId);
        return new ResponseEntity<>(DestinationDTO, HttpStatus.OK);
    }
}

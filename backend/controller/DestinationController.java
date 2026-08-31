package com.java.backend.controller;


import com.java.backend.model.Destination;
import com.java.backend.repositories.DestinationRepository;
import com.java.backend.service.DestinationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class DestinationController {
    @Autowired
    private DestinationService destinationService;
    @Autowired
    private DestinationRepository destinationRepository;

    @PostMapping("/api/destination")
    public ResponseEntity<Destination> createDestination(@RequestBody Destination destinationDTO) {
        Destination createdDestination = destinationService.createDestination(destinationDTO);
        return new ResponseEntity<>(createdDestination, HttpStatus.CREATED);
    }

    @GetMapping("/api/destination")
    public ResponseEntity<List<Destination>> getAllDestinations() {
        List<Destination> destinations = destinationService.getAllDestinations();
        return new ResponseEntity<>(destinations, HttpStatus.OK);
    }

    @PutMapping("api/destination/{destinationId}")
    public ResponseEntity<Destination> updateDestination(@RequestBody Destination destinationDTO, @PathVariable Long destinationId) {
        Destination updateDestinationDTO = destinationService.updateDestination(destinationDTO, destinationId);
        return new ResponseEntity<>(updateDestinationDTO, HttpStatus.OK);
    }

    @DeleteMapping("api/destination/{destinationId}")
    public ResponseEntity<String> deleteDestination(@PathVariable Long destinationId) {
        destinationService.deleteDestination(destinationId);
        return new ResponseEntity<>("Destination deleted", HttpStatus.OK);
    }

    @GetMapping("/api/destination/{destinationId}")
    public ResponseEntity<Destination> getDestiantionById(@PathVariable Long destinationId) {
        Destination DestinationDTO = destinationService.getDestinationById(destinationId);
        return new ResponseEntity<>(DestinationDTO, HttpStatus.OK);
    }
}

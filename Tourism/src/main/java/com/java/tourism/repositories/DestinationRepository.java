package com.java.tourism.repositories;

import com.java.tourism.model.Destination;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DestinationRepository extends JpaRepository<Destination,Long> {
    Destination findByDestinationName(String destinationName);
}

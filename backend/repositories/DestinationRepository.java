package com.java.backend.repositories;

import com.java.backend.model.Destination;
import org.springframework.data.jpa.repository.JpaRepository;

public interface  DestinationRepository extends JpaRepository<Destination,Long> {
    Destination findByDestinationName(String destinationName);
}

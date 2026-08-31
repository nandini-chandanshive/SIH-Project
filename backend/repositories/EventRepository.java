package com.java.backend.repositories;

import com.java.backend.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<Event,Long> {
    Event getEventsByEventName(String eventName);
}

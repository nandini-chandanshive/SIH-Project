package com.java.backend.service;

import com.java.backend.model.Event;

import java.util.List;

public interface EventService {
    //create,delete,getAll
    Event createEvent(Event event);
    List<Event> getAllEvents();
    Event getEventById(Long id);
    Event updateEvent(Long id, Event event);
    void deleteEvent(Long id);
    }


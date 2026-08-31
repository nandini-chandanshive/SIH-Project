package com.java.backend.service;

import com.java.backend.exception.APIException;
import com.java.backend.exception.ResourceNotFoundException;
import com.java.backend.model.Event;
import com.java.backend.repositories.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
public class EventServiceImpl implements EventService {

        @Autowired
        private EventRepository eventRepository;

        @Override
        public Event createEvent(Event event) {
            Event existingEvent = eventRepository.getEventsByEventName(event.getEventName());
            if(existingEvent != null)
                throw new APIException("Event already existed");
            event.setCreatedAt(LocalDateTime.now());
            event.setUpdatedAt(LocalDateTime.now());
            return eventRepository.save(event);
        }

        @Override
        public List<Event> getAllEvents() {
            List<Event> events = eventRepository.findAll();
            if(events.isEmpty())
                throw new APIException("Events not created");
            return eventRepository.findAll();
        }

        @Override
        public Event getEventById(Long eventId) {
            return eventRepository.findById(eventId)
                    .orElseThrow(() -> new ResourceNotFoundException("Event","eventId",eventId));
        }

        @Override
        public Event updateEvent(Long eventId, Event event) {

            Event existing = eventRepository.findById(eventId)
                    .orElseThrow(() -> new ResourceNotFoundException("Event","eventId",eventId));

            existing.setEventName(event.getEventName());
            existing.setEventDescription(event.getEventDescription());
            existing.setEventType(event.getEventType());

            existing.setEventState(event.getEventState());
            existing.setEventCity(event.getEventCity());
            existing.setEventDistrict(event.getEventDistrict());
            existing.setEventVenue(event.getEventVenue());
            existing.setEventAddress(event.getEventAddress());

            existing.setEventDate(event.getEventDate());
            existing.setStartTime(event.getStartTime());
            existing.setEndTime(event.getEndTime());

            existing.setOrganizer(event.getOrganizer());
            existing.setContactNumber(event.getContactNumber());
            existing.setEmail(event.getEmail());

            existing.setRegistrationRequired(event.isRegistrationRequired());
            existing.setRegistrationLink(event.getRegistrationLink());

            existing.setEventImage(event.getEventImage());

            existing.setUpdatedAt(LocalDateTime.now());

            return eventRepository.save(existing);
        }

        @Override
        public void deleteEvent(Long eventId) {
            Event existingEvent = eventRepository.findById(eventId)
                    .orElseThrow(() -> new ResourceNotFoundException("Event","eventId",eventId));
            eventRepository.delete(existingEvent);
        }
    }


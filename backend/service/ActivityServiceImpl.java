package com.java.backend.service;

import com.java.backend.model.Activity;
import com.java.backend.repositories.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ActivityServiceImpl implements ActivityService{
    @Autowired
    private ActivityRepository activityRepository;

    @Override
    public Activity createActivity(Activity activity) {

            activity.setCreatedAt(LocalDateTime.now());
            activity.setUpdatedAt(LocalDateTime.now());

            return activityRepository.save(activity);
        }

        @Override
        public List<Activity> getAllActivities() {
            return activityRepository.findAll();
        }

        @Override
        public Activity getActivityById(Long id) {

            return activityRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Activity not found"));
        }

        @Override
        public Activity updateActivity(Long id, Activity activity) {

            Activity existing = activityRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Activity not found"));

            existing.setActivityName(activity.getActivityName());
            existing.setActivityDescription(activity.getActivityDescription());
            existing.setActivityType(activity.getActivityType());

            existing.setActivityState(activity.getActivityState());
            existing.setActivityCity(activity.getActivityCity());
            existing.setActivityAddress(activity.getActivityAddress());

            existing.setPrice(activity.getPrice());
            existing.setDuration(activity.getDuration());

            existing.setContactNumber(activity.getContactNumber());
            existing.setFacilities(activity.getFacilities());
            existing.setActivityImage(activity.getActivityImage());

            existing.setUpdatedAt(LocalDateTime.now());

            return activityRepository.save(existing);
        }

        @Override
        public void deleteActivity(Long id) {
            activityRepository.deleteById(id);
        }
    }


package com.java.backend.service;

import com.java.backend.model.Activity;

import java.util.List;

public interface ActivityService {
    Activity createActivity(Activity activity);
    List<Activity> getAllActivities();
    Activity getActivityById(Long id);
    Activity updateActivity(Long id, Activity activity);
    void deleteActivity(Long id);
}

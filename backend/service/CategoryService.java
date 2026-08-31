package com.java.backend.service;

import com.java.backend.model.Category;

import java.util.List;

public interface CategoryService {
    // create, update, delete, get, getById
    Category createCategory(Category category);
    Category updateCategory(Category category, Long categoryId);
    List<Category> getAllCategories();
    void deleteCategory(Long categoryId);
   Category getCategoryById(Long categoryId);

}

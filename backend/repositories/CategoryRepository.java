package com.java.backend.repositories;

import com.java.backend.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category,Long> {
    Category getCategoriesByCategoryName(String categoryName);
}

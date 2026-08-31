package com.java.backend.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long categoryId;
    private String categoryName;
    private String categoryDescription;
    private String categoryImage;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

  //  @OneToMany(mappedBy = "destinationCategory")
  //  @JsonIgnore
  //  private List<Destination> destinations;
}

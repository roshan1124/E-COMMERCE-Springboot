package com.Practice.Ecom.Repository;

import com.Practice.Ecom.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepo extends JpaRepository<Category,Long> {
}

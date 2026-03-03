package com.Practice.Ecom.Service;

import com.Practice.Ecom.Entity.Category;

import java.util.List;

public interface CategoryService {
    Category createCategory(Category category);

    List<Category> getAllCategories();

    Category getCategoryById(Long categoryId);
}

package com.Practice.Ecom.Service.Imp;

import com.Practice.Ecom.Entity.Category;
import com.Practice.Ecom.Repository.CategoryRepo;
import com.Practice.Ecom.Service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryServiceImp implements CategoryService {
    public CategoryRepo categoryRepo;
    @Autowired
    public CategoryServiceImp(CategoryRepo categoryRepo)
    {
        this.categoryRepo=categoryRepo;

    }

    @Override
    public Category createCategory(Category category) {
        return categoryRepo.save(category);
    }

    @Override
    public List<Category> getAllCategories() {
        return categoryRepo.findAll();
    }

    @Override
    public Category getCategoryById(Long categoryId) {
        return categoryRepo.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }

}

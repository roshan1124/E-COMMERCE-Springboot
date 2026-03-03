package com.Practice.Ecom.RestController;

import com.Practice.Ecom.Entity.Category;
import com.Practice.Ecom.Service.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    public CategoryService categoryService;
    public CategoryController(CategoryService categoryService){
        this.categoryService=categoryService;
    }

    @PostMapping
    public Category create(@RequestBody Category category) {
        return categoryService.createCategory(category);
    }

    @GetMapping
    public List<Category> Getall(){
        return categoryService.getAllCategories();
    }

    @GetMapping("/{id}")
    public Category getbyid(@PathVariable long id){
        return categoryService.getCategoryById(id);
    }

}

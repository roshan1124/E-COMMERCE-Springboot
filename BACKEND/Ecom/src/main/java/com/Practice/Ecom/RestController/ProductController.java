package com.Practice.Ecom.RestController;

import com.Practice.Ecom.Entity.Product;
import com.Practice.Ecom.Service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    public ProductService productService;
    public ProductController(ProductService productService){
        this.productService=productService;
    }

    @PostMapping
    public Product create(@RequestBody Product product){
        return productService.createProduct(product);
    }

    @PutMapping("/{productId}")  // Add this
    public Product update(@PathVariable Long productId, @RequestBody Product product){
        return productService.updateProduct(productId,product);
    }

    @GetMapping("/{productId}")
    public Product getproductbyid(@PathVariable Long productId){
        return productService.getProductById(productId);
    }

    @GetMapping("/category/{categoryId}")
    public List<Product> getProductsByCategory(
            @PathVariable Long categoryId) {

        return productService.getProductsByCategory(categoryId);
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

}

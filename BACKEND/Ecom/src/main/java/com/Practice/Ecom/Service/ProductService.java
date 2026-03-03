package com.Practice.Ecom.Service;

import com.Practice.Ecom.Entity.Product;

import java.util.List;

public interface ProductService {
    Product createProduct(Product product);

    Product updateProduct(Long productId, Product product);

    Product getProductById(Long productId);

    List<Product> getProductsByCategory(Long categoryId);

    List<Product> getAllProducts();
}

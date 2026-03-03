package com.Practice.Ecom.Repository;

import com.Practice.Ecom.Entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepo extends JpaRepository<Cart,Long> {
    Cart findByUserId(Long userId);
}

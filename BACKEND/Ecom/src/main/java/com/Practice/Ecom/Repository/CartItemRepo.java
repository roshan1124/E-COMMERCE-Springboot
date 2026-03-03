package com.Practice.Ecom.Repository;

import com.Practice.Ecom.Entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepo extends JpaRepository<CartItem,Long> {
}

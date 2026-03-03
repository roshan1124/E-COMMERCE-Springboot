package com.Practice.Ecom.Service;

import com.Practice.Ecom.Entity.Cart;

public interface CartService {
    Cart getCartByUserId(Long userId);

    Cart addProductToCart(Long userId, Long productId, int quantity);

    Cart updateProductQuantity(Long userId, Long productId, int quantity);

    void removeProductFromCart(Long userId, Long productId);

    void clearCart(Long userId);
}

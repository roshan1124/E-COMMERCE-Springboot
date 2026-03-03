package com.Practice.Ecom.RestController;

import com.Practice.Ecom.Entity.Cart;
import com.Practice.Ecom.Service.CartService;
import com.Practice.Ecom.Security.UserPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    public CartService cartService;
    public CartController(CartService cartService){
        this.cartService=cartService;
    }

    @GetMapping
    public Cart getCart(@AuthenticationPrincipal UserPrincipal currentUser){
        Long userId = currentUser.getId(); // Get user ID from authenticated user
        return cartService.getCartByUserId(userId);
    }

    @PostMapping("/add")  // Add this
    public Cart addProduct(@AuthenticationPrincipal UserPrincipal currentUser,
                           @RequestParam Long productId,
                           @RequestParam int quantity) {
        System.out.println("===== ADD TO CART CONTROLLER CALLED =====");
        Long userId = currentUser.getId();
        return cartService.addProductToCart(userId, productId, quantity);
    }

    @PutMapping
    public Cart update(@AuthenticationPrincipal UserPrincipal currentUser,
                       @RequestParam Long productId,
                       @RequestParam int quantity){
        Long userId = currentUser.getId();
        return cartService.updateProductQuantity(userId, productId, quantity);
    }

    @DeleteMapping
    public void deletefromcart(@AuthenticationPrincipal UserPrincipal currentUser,
                               @RequestParam Long productId){
        Long userId = currentUser.getId();
        cartService.removeProductFromCart(userId, productId);
    }
}
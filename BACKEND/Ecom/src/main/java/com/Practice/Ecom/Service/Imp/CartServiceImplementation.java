package com.Practice.Ecom.Service.Imp;

import com.Practice.Ecom.Entity.Cart;
import com.Practice.Ecom.Entity.CartItem;
import com.Practice.Ecom.Entity.Product;
import com.Practice.Ecom.Entity.User;
import com.Practice.Ecom.Repository.CartRepo;
import com.Practice.Ecom.Repository.ProductRepo;
import com.Practice.Ecom.Repository.UserRepo;
import com.Practice.Ecom.Service.CartService;
import org.springframework.stereotype.Service;

import java.util.Iterator;
import java.util.Optional;

@Service
public class CartServiceImplementation implements CartService {

    private final CartRepo cartRepo;
    private final ProductRepo productRepo;
    private final UserRepo userRepo;

    public CartServiceImplementation(CartRepo cartRepo, ProductRepo productRepo, UserRepo userRepo) {
        this.cartRepo = cartRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
    }

    @Override
    public Cart getCartByUserId(Long userId) {
        System.out.println("🔍 Getting cart for user ID: " + userId);

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepo.findByUserId(userId);

        if (cart == null) {
            System.out.println("🆕 No cart found, creating new cart for user: " + userId);
            cart = new Cart();
            cart.setUser(user);
            cart = cartRepo.save(cart);
        }

        System.out.println("📦 Cart ID: " + cart.getId());
        System.out.println("📊 Number of items in cart: " +
                (cart.getCartItems() != null ? cart.getCartItems().size() : 0));

        if (cart.getCartItems() != null && !cart.getCartItems().isEmpty()) {
            System.out.println("📝 Items in cart:");
            cart.getCartItems().forEach(item ->
                    System.out.println("   - Product ID: " + item.getProduct().getId() +
                            ", Name: " + item.getProduct().getName() +
                            ", Quantity: " + item.getQuantity())
            );
        } else {
            System.out.println("❌ Cart has no items");
        }

        return cart;
    }

    @Override
    public Cart addProductToCart(Long userId, Long productId, int quantity) {
        System.out.println("➕ ADDING PRODUCT TO CART - User: " + userId + ", Product: " + productId + ", Qty: " + quantity);

        if (quantity <= 0) {
            throw new RuntimeException("Quantity must be greater than zero");
        }

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Cart cart = cartRepo.findByUserId(userId);
        if (cart == null) {
            System.out.println("🆕 Creating new cart for user: " + userId);
            cart = new Cart();
            cart.setUser(user);
        } else {
            System.out.println("📦 Found existing cart with ID: " + cart.getId());
        }

        Optional<CartItem> existingItem = cart.getCartItems()
                .stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            System.out.println("🔄 Updated existing item - New quantity: " + item.getQuantity());
        } else {
            CartItem newItem = new CartItem();
            newItem.setProduct(product);
            newItem.setQuantity(quantity);
            newItem.setCart(cart);
            cart.getCartItems().add(newItem);
            System.out.println("✅ Added new item to cart");
        }

        Cart savedCart = cartRepo.save(cart);
        System.out.println("💾 Cart saved successfully");

        return savedCart;
    }

    @Override
    public Cart updateProductQuantity(Long userId, Long productId, int quantity) {

        if (quantity < 0) {
            throw new RuntimeException("Quantity cannot be negative");
        }

        Cart cart = cartRepo.findByUserId(userId);
        if (cart == null) {
            throw new RuntimeException("Cart not found");
        }

        Iterator<CartItem> iterator = cart.getCartItems().iterator();
        boolean found = false;

        while (iterator.hasNext()) {
            CartItem item = iterator.next();
            if (item.getProduct().getId().equals(productId)) {
                found = true;
                if (quantity == 0) {
                    iterator.remove();
                } else {
                    item.setQuantity(quantity);
                }
                break;
            }
        }

        if (!found) {
            throw new RuntimeException("Product not found in cart");
        }

        return cartRepo.save(cart);
    }

    @Override
    public void removeProductFromCart(Long userId, Long productId) {

        Cart cart = cartRepo.findByUserId(userId);
        if (cart == null) {
            throw new RuntimeException("Cart not found");
        }

        boolean removed = cart.getCartItems()
                .removeIf(item -> item.getProduct().getId().equals(productId));

        if (!removed) {
            throw new RuntimeException("Product not found in cart");
        }

        cartRepo.save(cart);
    }

    @Override
    public void clearCart(Long userId) {

        Cart cart = cartRepo.findByUserId(userId);
        if (cart == null) {
            throw new RuntimeException("Cart not found");
        }
        cart.getCartItems().clear();
        cartRepo.save(cart);
    }

}
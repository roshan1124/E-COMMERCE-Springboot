package com.Practice.Ecom.RestController;

import com.Practice.Ecom.Entity.Order;
import com.Practice.Ecom.Service.OrderService;
import com.Practice.Ecom.Security.UserPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import java.util.List;

@RestController
@RequestMapping("/api/order")
public class OrderController {
    public OrderService orderService;
    public OrderController(OrderService orderService){
        this.orderService=orderService;
    }

    @PostMapping
    public Order placeorder(@AuthenticationPrincipal UserPrincipal currentUser){
        System.out.println("========== PLACE ORDER CALLED ==========");
        System.out.println("Current user from token: " + currentUser);
        System.out.println("User ID from token: " + currentUser.getId());
        System.out.println("User email from token: " + currentUser.getUsername());

        Long userId = currentUser.getId();
        return orderService.placeOrder(userId);
    }

    @GetMapping("/my-orders")
    public List<Order> getMyOrders(@AuthenticationPrincipal UserPrincipal currentUser){
        Long userId = currentUser.getId();
        return orderService.getOrdersByUser(userId);
    }

    @GetMapping("/{orderId}")
    public Order getorderbyid(@PathVariable Long orderId){
        return orderService.getOrderById(orderId);
    }
}
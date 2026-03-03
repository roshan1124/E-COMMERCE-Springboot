package com.Practice.Ecom.Service;

import com.Practice.Ecom.Entity.Order;
import java.util.List;

public interface OrderService {
    Order placeOrder(Long userId);

    List<Order> getOrdersByUser(Long userId);

    Order getOrderById(Long orderId);

    // Admin methods
    List<Order> findAllOrders();

    Order updateOrderStatus(Long orderId, String status);
}
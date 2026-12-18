package com.bua.delivery.service;

import com.bua.delivery.model.Order;
import com.bua.delivery.model.OrderItem;
import com.bua.delivery.model.OrderRequest;

import java.util.List;

public interface OrderService {

    public Order createOrder(OrderRequest request);
    public Order getOrderById(int id);
    public List<OrderItem> getOrderItems(int orderId);
    public Order updateStatus(int id, String status);

}

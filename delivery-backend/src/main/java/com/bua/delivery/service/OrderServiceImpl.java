package com.bua.delivery.service;

import com.bua.delivery.model.Order;
import com.bua.delivery.model.OrderItem;
import com.bua.delivery.model.OrderRequest;
import com.bua.delivery.repository.OrderItemRepository;
import com.bua.delivery.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderServiceImpl implements OrderService{

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Override
    public Order createOrder(OrderRequest request) {
        Order order=request.getOrder();
        orderRepository.save(order);

        for(OrderItem item : request.getItems()){
            item.setOrderId(order.getId());
            orderItemRepository.save(item);
        }

        return order;
    }

    @Override
    public Order getOrderById(int id) {
        return orderRepository.findById(id).get();
    }

    @Override
    public List<OrderItem> getOrderItems(int orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }

    @Override
    public Order updateStatus(int id, String status) {
        Order order=orderRepository.findById(id).get();
        order.setStatus(status);
        orderRepository.save(order);
        return order;
    }

}

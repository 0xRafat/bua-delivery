package com.bua.delivery.controller;

import com.bua.delivery.model.Order;
import com.bua.delivery.model.OrderItem;
import com.bua.delivery.model.OrderRequest;
import com.bua.delivery.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/create")
    public Order createOrder(@RequestBody OrderRequest request){
        return orderService.createOrder(request);
    }

    @GetMapping("/get-order-by-id/{id}")
    public Order getOrderById(@PathVariable int id){
        return orderService.getOrderById(id);
    }

    @GetMapping("/get-order-items/{orderId}")
    public List<OrderItem> getOrderItems(@PathVariable int orderId){
        return orderService.getOrderItems(orderId);
    }

    @PatchMapping("/update-status/{id}")
    public Order updateStatus(@PathVariable int id, @RequestParam String status){
        return orderService.updateStatus(id,status);
    }

}

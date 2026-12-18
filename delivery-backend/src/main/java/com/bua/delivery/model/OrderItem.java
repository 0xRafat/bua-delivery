package com.bua.delivery.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name="order_items")
@Setter
@Getter
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="order_id")
    private int orderId;

    @Column(name="food_item_id")
    private int foodItemId;

    @Column(name="food_name")
    private String foodName;

    private double price;

    private int quantity;

}

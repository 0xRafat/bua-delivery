package com.bua.delivery.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name="orders")
@Setter
@Getter
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="customer_name")
    private String customerName;

    private String address;

    @Column(name="restaurant_id")
    private int restaurantId;

    private double total;

    private String status;

}

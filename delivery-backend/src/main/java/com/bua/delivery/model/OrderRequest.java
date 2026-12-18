package com.bua.delivery.model;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Setter
@Getter
public class OrderRequest {

    private Order order;

    private List<OrderItem> items;

}

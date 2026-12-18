package com.bua.delivery.service;

import com.bua.delivery.model.Restaurant;

import java.util.List;

public interface RestaurantService {

    public List<Restaurant> getRestaurants();
    public Restaurant getRestaurantById(int id);

}

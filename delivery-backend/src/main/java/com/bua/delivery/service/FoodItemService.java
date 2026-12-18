package com.bua.delivery.service;

import com.bua.delivery.model.FoodItem;

import java.util.List;

public interface FoodItemService {

    public List<FoodItem> getFoodByRestaurant(int restaurantId);

}

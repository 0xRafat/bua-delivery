package com.bua.delivery.service;

import com.bua.delivery.model.FoodItem;
import org.springframework.data.domain.Page;

public interface FoodItemService {

    public Page<FoodItem> getFoodByRestaurant(int restaurantId,int pageNumber,int pageSize);

}

package com.bua.delivery.service;

import com.bua.delivery.model.FoodItem;
import com.bua.delivery.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoodItemServiceImpl implements FoodItemService{

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Override
    public List<FoodItem> getFoodByRestaurant(int restaurantId) {
        return foodItemRepository.findByRestaurantId(restaurantId);
    }

}

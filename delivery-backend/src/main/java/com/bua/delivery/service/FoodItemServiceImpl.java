package com.bua.delivery.service;

import com.bua.delivery.model.FoodItem;
import com.bua.delivery.repository.FoodItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class FoodItemServiceImpl implements FoodItemService{

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Override
    public Page<FoodItem> getFoodByRestaurant(int restaurantId,int pageNumber,int pageSize) {

        Pageable pageable = PageRequest.of(pageNumber,pageSize);
        return foodItemRepository.findByRestaurantId(restaurantId,pageable);
    }

}

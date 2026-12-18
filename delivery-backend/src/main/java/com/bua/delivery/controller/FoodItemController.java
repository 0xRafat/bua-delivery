package com.bua.delivery.controller;

import com.bua.delivery.model.FoodItem;
import com.bua.delivery.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/food")
public class FoodItemController {

    @Autowired
    private FoodItemService foodItemService;

    @GetMapping("/get-food-by-restaurant/{restaurantId}")
    public List<FoodItem> getFoodByRestaurant(@PathVariable int restaurantId){
        return foodItemService.getFoodByRestaurant(restaurantId);
    }

}

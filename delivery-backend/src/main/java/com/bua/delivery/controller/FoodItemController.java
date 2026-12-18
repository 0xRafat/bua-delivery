package com.bua.delivery.controller;

import com.bua.delivery.model.FoodItem;
import com.bua.delivery.service.FoodItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/food")
public class FoodItemController {

    @Autowired
    private FoodItemService foodItemService;

    @GetMapping("/get-food-by-restaurant/{restaurantId}")
    public Page<FoodItem> getFoodByRestaurant(@PathVariable int restaurantId,
                                              @RequestParam(defaultValue = "0") int pageNumber,
                                              @RequestParam(defaultValue = "5") int pageSize
                                              ){
        return foodItemService.getFoodByRestaurant(restaurantId,pageNumber,pageSize);
    }

}

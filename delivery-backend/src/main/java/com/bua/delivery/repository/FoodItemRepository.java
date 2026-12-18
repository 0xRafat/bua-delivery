package com.bua.delivery.repository;

import com.bua.delivery.model.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem,Integer> {

    public List<FoodItem> findByRestaurantId(int restaurantId);

}

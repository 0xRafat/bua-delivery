package com.bua.delivery.repository;

import com.bua.delivery.model.FoodItem;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem,Integer> {

    public Page<FoodItem> findByRestaurantId(int restaurantId,Pageable pageable);

}

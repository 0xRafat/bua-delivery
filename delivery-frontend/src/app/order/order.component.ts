import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeliveryService } from '../service/delivery.service';
import { AuthService } from '../service/auth.service';
import { Restaurant } from '../models/restaurant.model';
import { FoodItem } from '../models/food-item.model';
import { CartLine } from '../models/cart-line.model';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css'],
})
export class OrderComponent implements OnInit {

  restaurants: Restaurant[] = [];
  foods: FoodItem[] = [];
  cart: CartLine[] = [];

  selectedRestaurant: Restaurant | null = null;
  customerName: string = '';
  address: string = '';

  placedOrderId: number = 0;
  message: string = '';

  pageNumber: number = 0;
  pageSize: number = 2;
  totalPages: number = 0;

  constructor(
    private deliveryService: DeliveryService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['login']);
      return;
    }
    this.loadRestaurants();
  }

  loadRestaurants() {
    this.deliveryService.getRestaurants().subscribe((data) => {
      this.restaurants = data;
    });
  }

  openRestaurant(restaurant: Restaurant) {
    this.selectedRestaurant = restaurant;
    this.cart = [];
    this.placedOrderId = 0;
    this.message = '';
    this.pageNumber = 0;
    this.loadFood();
  }

  loadFood() {
    this.deliveryService
      .getFood(this.selectedRestaurant!.id, this.pageNumber, this.pageSize)
      .subscribe((data) => {
        this.foods = data.content;
        this.totalPages = data.totalPages;
      });
  }

  nextPage() {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber = this.pageNumber + 1;
      this.loadFood();
    }
  }

  previousPage() {
    if (this.pageNumber > 0) {
      this.pageNumber = this.pageNumber - 1;
      this.loadFood();
    }
  }

  backToRestaurants() {
    this.selectedRestaurant = null;
    this.foods = [];
    this.cart = [];
    this.pageNumber = 0;
    this.totalPages = 0;
  }

  addToCart(food: FoodItem) {
    for (let line of this.cart) {
      if (line.foodItemId === food.id) {
        line.quantity = line.quantity + 1;
        return;
      }
    }
    this.cart.push({ foodItemId: food.id, name: food.name, price: food.price, quantity: 1 });
  }

  removeFromCart(line: CartLine) {
    this.cart = this.cart.filter((c) => c.foodItemId !== line.foodItemId);
  }

  getTotal() {
    let total = 0;
    for (let line of this.cart) {
      total = total + line.price * line.quantity;
    }
    return total;
  }

  placeOrder() {
    if (this.customerName === '' || this.address === '' || this.cart.length === 0) {
      this.message = 'Please fill your name, address and add at least one item.';
      return;
    }

    let items = this.cart.map((line) => ({
      foodItemId: line.foodItemId,
      foodName: line.name,
      price: line.price,
      quantity: line.quantity,
    }));

    let body = {
      order: {
        customerName: this.customerName,
        address: this.address,
        restaurantId: this.selectedRestaurant!.id,
        total: this.getTotal(),
        status: 'PREPARING',
      },
      items: items,
    };

    this.deliveryService.createOrder(body).subscribe((order) => {
      this.placedOrderId = order.id;
      this.message = '';
      this.cart = [];
    });
  }

}

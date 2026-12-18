import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Restaurant } from '../models/restaurant.model';
import { FoodItem } from '../models/food-item.model';
import { Order } from '../models/order.model';
import { OrderItem } from '../models/order-item.model';

@Injectable({
  providedIn: 'root',
})
export class DeliveryService {

  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getRestaurants(): Observable<Restaurant[]> {
    return this.http.get<Restaurant[]>(this.url + '/restaurant/get-restaurants');
  }

  getFood(restaurantId: number, pageNumber: number, pageSize: number): Observable<any> {
    return this.http.get<any>(this.url + '/food/get-food-by-restaurant/' + restaurantId + '?pageNumber=' + pageNumber + '&pageSize=' + pageSize);
  }

  createOrder(body: any): Observable<Order> {
    return this.http.post<Order>(this.url + '/order/create', body);
  }

  getOrder(id: number): Observable<Order> {
    return this.http.get<Order>(this.url + '/order/get-order-by-id/' + id);
  }

  getOrderItems(id: number): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(this.url + '/order/get-order-items/' + id);
  }

  updateStatus(id: number, status: string): Observable<Order> {
    return this.http.patch<Order>(this.url + '/order/update-status/' + id + '?status=' + status, {});
  }

}

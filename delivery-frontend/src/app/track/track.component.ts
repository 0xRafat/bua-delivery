import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeliveryService } from '../service/delivery.service';
import { AuthService } from '../service/auth.service';
import { Order } from '../models/order.model';
import { OrderItem } from '../models/order-item.model';

@Component({
  selector: 'app-track',
  templateUrl: './track.component.html',
  styleUrls: ['./track.component.css'],
})
export class TrackComponent implements OnInit {

  orderId: number = 0;
  order: Order | null = null;
  items: OrderItem[] = [];
  message: string = '';

  constructor(
    private deliveryService: DeliveryService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['login']);
    }
  }

  isAdmin() {
    return this.authService.isAdmin();
  }

  track() {
    this.message = '';
    this.deliveryService.getOrder(this.orderId).subscribe({
      next: (data) => {
        this.order = data;
        this.loadItems();
      },
      error: () => {
        this.order = null;
        this.items = [];
        this.message = 'No order found with this number.';
      },
    });
  }

  loadItems() {
    this.deliveryService.getOrderItems(this.orderId).subscribe((data) => {
      this.items = data;
    });
  }

  moveToNextStatus() {
    let next = 'ON_THE_WAY';
    if (this.order?.status === 'ON_THE_WAY') {
      next = 'DELIVERED';
    }
    this.deliveryService.updateStatus(this.orderId, next).subscribe((data) => {
      this.order = data;
    });
  }

}

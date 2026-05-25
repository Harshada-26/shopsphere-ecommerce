import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css'],
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];

  ngOnInit(): void {
    this.orders = JSON.parse(localStorage.getItem('orders') || '[]');
  }
}

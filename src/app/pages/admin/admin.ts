import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class AdminComponent implements OnInit {
  totalOrders = 0;

  totalRevenue = 0;

  totalProducts = 8;

  totalUsers = 0;

  recentOrders: any[] = [];

  ngOnInit(): void {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    this.totalOrders = orders.length;

    this.totalUsers = users.length;

    this.recentOrders = orders.reverse();

    this.totalRevenue = orders.reduce(
      (total: number, order: any) => {
        return total + order.total;
      },

      0,
    );
  }
}

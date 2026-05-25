import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class CheckoutComponent implements OnInit {
  cartItems: any[] = [];

  totalPrice = 0;

  fullName = '';
  phone = '';
  address = '';
  city = '';
  state = '';
  pincode = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.cartItems = JSON.parse(localStorage.getItem('cart') || '[]');

    this.calculateTotal();
  }

  calculateTotal() {
    this.totalPrice = this.cartItems.reduce(
      (total, item) => {
        return total + item.price * item.quantity;
      },

      0,
    );
  }

  placeOrder() {
    const order = {
      customer: {
        fullName: this.fullName,
        phone: this.phone,
        address: this.address,
        city: this.city,
        state: this.state,
        pincode: this.pincode,
      },

      items: this.cartItems,

      total: this.totalPrice,

      orderDate: new Date(),
    };

    let orders = JSON.parse(localStorage.getItem('orders') || '[]');

    orders.push(order);

    localStorage.setItem('orders', JSON.stringify(orders));

    localStorage.removeItem('cart');

    alert('Order Placed Successfully');

    this.router.navigate(['/products']);
  }
}

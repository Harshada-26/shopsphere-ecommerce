import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  totalPrice = 0;

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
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

  increaseQuantity(index: number) {
    this.cartItems[index].quantity++;

    this.updateCart();
  }

  decreaseQuantity(index: number) {
    if (this.cartItems[index].quantity > 1) {
      this.cartItems[index].quantity--;

      this.updateCart();
    }
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);

    this.updateCart();
  }

  updateCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));

    this.calculateTotal();
  }
}

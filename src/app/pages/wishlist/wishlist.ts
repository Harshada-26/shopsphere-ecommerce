import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wishlist.html',
  styleUrls: ['./wishlist.css'],
})
export class WishlistComponent implements OnInit {
  wishlistItems: any[] = [];

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist() {
    this.wishlistItems = JSON.parse(localStorage.getItem('wishlist') || '[]');
  }

  removeItem(index: number) {
    this.wishlistItems.splice(index, 1);

    localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const existingProduct = cart.find((item: any) => item.id === product.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    alert(product.name + ' added to cart');
  }
}

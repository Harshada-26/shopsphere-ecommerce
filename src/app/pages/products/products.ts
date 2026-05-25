import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Product } from '../../models/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class ProductsComponent {
  searchText = '';

  selectedCategory = 'All';

  categories = ['All', 'Electronics', 'Fashion', 'Accessories'];

  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 2999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200',
      description: 'Premium sound quality wireless headphones.',
    },

    {
      id: 2,
      name: 'Smart Watch',
      price: 4999,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200',
      description: 'Modern smartwatch with fitness tracking.',
    },

    {
      id: 3,
      name: 'Gaming Mouse',
      price: 1499,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200',
      description: 'High precision gaming mouse.',
    },

    {
      id: 4,
      name: 'Bluetooth Speaker',
      price: 2499,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=1200',
      description: 'Portable speaker with deep bass.',
    },

    {
      id: 5,
      name: 'Laptop',
      price: 55999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200',
      description: 'Powerful laptop for productivity.',
    },

    {
      id: 6,
      name: 'DSLR Camera',
      price: 45999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200',
      description: 'Professional photography camera.',
    },

    {
      id: 7,
      name: 'Running Shoes',
      price: 3499,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200',
      description: 'Comfortable sports running shoes.',
    },

    {
      id: 8,
      name: 'iPhone',
      price: 79999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200',
      description: 'Latest smartphone with premium features.',
    },
  ];

  get filteredProducts() {
    return this.products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' || product.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  addToCart(product: Product) {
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

  addToWishlist(product: Product) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    const exists = wishlist.find((item: any) => item.id === product.id);

    if (!exists) {
      wishlist.push(product);

      localStorage.setItem('wishlist', JSON.stringify(wishlist));

      alert(product.name + ' added to wishlist');
    } else {
      alert('Product already in wishlist');
    }
  }
}

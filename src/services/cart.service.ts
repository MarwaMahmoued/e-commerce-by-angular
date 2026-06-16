import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems = signal<CartItem[]>([]);

  totalCartPrice = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.price * item.quantity, 0);
  });

  totalCartCount = computed(() => {
    return this.cartItems().reduce((acc, item) => acc + item.quantity, 0);
  });

  addToCart(product: any, quantity: number) {
    this.cartItems.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...items, { 
        id: product.id, 
        title: product.title, 
        price: product.price, 
        thumbnail: product.thumbnail, 
        quantity, 
        stock: product.stock 
      }];
    });
  }

  updateQuantity(productId: string, quantity: number) {
    this.cartItems.update(items => 
      items.map(i => i.id === productId ? { ...i, quantity } : i)
    );
  }

  removeFromCart(productId: string) {
    this.cartItems.update(items => items.filter(i => i.id !== productId));
  }

  clearCart() {
    this.cartItems.set([]);
  }
}

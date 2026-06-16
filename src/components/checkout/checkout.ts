import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { StaticData } from '../../services/product';
import { UserService } from '../../services/user.service';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../services/toast.service';
import { CartService, CartItem } from '../../services/cart.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="checkout-container">
      <header class="checkout-header">
        <h1>Your Shopping Cart</h1>
        <p>Review your luxury collection before final confirmation.</p>
      </header>

      @if (cartItems().length > 0) {
        <div class="cart-grid">
          <div class="cart-table-wrapper box-shadow">
            <table class="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (item of cartItems(); track item.id) {
                  <tr>
                    <td class="product-cell">
                      <img [src]="item.thumbnail" [alt]="item.title" class="table-img">
                      <div class="item-info">
                        <span class="item-title">{{ item.title }}</span>
                        <span class="item-stock">Available: {{ item.stock }}</span>
                      </div>
                    </td>
                    <td>\${{ item.price }}</td>
                    <td>
                      <div class="qty-selector">
                        <button (click)="updateQty(item, -1)" [disabled]="item.quantity <= 1">－</button>
                        <span>{{ item.quantity }}</span>
                        <button (click)="updateQty(item, 1)" [disabled]="item.quantity >= item.stock">＋</button>
                      </div>
                    </td>
                    <td class="font-bold">\${{ (item.price * item.quantity).toFixed(2) }}</td>
                    <td>
                      <button (click)="remove(item.id)" class="btn-remove">✕</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <div class="summary-card box-shadow">
            <h3>Order Summary</h3>
            <div class="summary-row">
              <span>Items Total</span>
              <span>\${{ totalPrice().toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Delivery</span>
              <span class="free">FREE</span>
            </div>
            <hr>
            <div class="summary-row final">
              <span>Grand Total</span>
              <span class="grand-price">\${{ totalPrice().toFixed(2) }}</span>
            </div>
            
            <button class="btn-confirm" [disabled]="isProcessing()" (click)="confirmOrder()">
              {{ isProcessing() ? 'Processing...' : 'Confirm Order' }}
            </button>
            <a routerLink="/products" class="continue-link">Continue Shopping</a>
          </div>
        </div>
      } @else {
        <div class="empty-cart">
          <div class="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Explore our premium catalog and find something special.</p>
          <button class="btn-primary" routerLink="/products">Go to Market</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .checkout-container { padding: 4rem 5%; background: #f8fafc; min-height: 90vh; }
    .checkout-header { text-align: center; margin-bottom: 3rem; }
    .checkout-header h1 { font-size: 2.5rem; color: #0f172a; font-weight: 800; }
    
    .cart-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; max-width: 1400px; margin: 0 auto; }
    
    .cart-table-wrapper { background: white; border-radius: 20px; border: 1px solid #e2e8f0; overflow: hidden; }
    .cart-table { width: 100%; border-collapse: collapse; text-align: left; }
    .cart-table th { padding: 1.5rem; background: #f1f5f9; color: #475569; font-size: 0.8rem; text-transform: uppercase; }
    .cart-table td { padding: 1.5rem; border-bottom: 1px solid #f8fafc; vertical-align: middle; }
    
    .product-cell { display: flex; gap: 1.5rem; align-items: center; }
    .table-img { width: 80px; height: 80px; object-fit: cover; border-radius: 12px; }
    .item-info { display: flex; flex-direction: column; }
    .item-title { font-weight: 700; color: #1e293b; font-size: 1.1rem; }
    .item-stock { font-size: 0.75rem; color: #94a3b8; }

    .qty-selector { display: flex; align-items: center; gap: 1rem; background: #f1f5f9; padding: 0.5rem; border-radius: 10px; width: fit-content; }
    .qty-selector button { background: white; border: none; width: 28px; height: 28px; border-radius: 6px; cursor: pointer; font-weight: 800; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    .qty-selector button:disabled { opacity: 0.4; cursor: not-allowed; }

    .btn-remove { background: none; border: none; color: #94a3b8; cursor: pointer; font-size: 1.1rem; transition: color 0.2s; }
    .btn-remove:hover { color: #ef4444; }

    .summary-card { background: white; border-radius: 20px; padding: 2rem; border: 1px solid #e2e8f0; height: fit-content; position: sticky; top: 100px; }
    .summary-card h3 { font-size: 1.5rem; margin-bottom: 1.5rem; color: #0f172a; }
    .summary-row { display: flex; justify-content: space-between; margin-bottom: 1rem; color: #64748b; }
    .summary-row.final { font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-top: 1.5rem; }
    .free { color: #10b981; font-weight: 700; }
    .grand-price { color: #0f172a; }

    .btn-confirm { width: 100%; padding: 1.25rem; background: #0f172a; color: white; border: none; border-radius: 12px; font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.2s; margin-top: 1.5rem; }
    .btn-confirm:hover { background: #1e293b; transform: translateY(-2px); }
    .btn-confirm:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

    .continue-link { display: block; text-align: center; margin-top: 1rem; color: #64748b; text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .continue-link:hover { text-decoration: underline; }

    .empty-cart { text-align: center; padding: 5rem 0; }
    .empty-icon { font-size: 5rem; margin-bottom: 1.5rem; }
    .empty-cart h2 { font-size: 2rem; margin-bottom: 0.5rem; color: #1e293b; }
    .empty-cart p { color: #64748b; margin-bottom: 2rem; }
    .btn-primary { padding: 1rem 2rem; background: #0f172a; color: white; border: none; border-radius: 12px; font-weight: 700; cursor: pointer; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CheckoutComponent {
  private router = inject(Router);
  private productService = inject(StaticData);
  private userService = inject(UserService);
  private http = inject(HttpClient);
  private toastService = inject(ToastService);
  private cartService = inject(CartService);

  cartItems = this.cartService.cartItems;
  totalPrice = this.cartService.totalCartPrice;
  isProcessing = signal<boolean>(false);

  updateQty(item: CartItem, delta: number) {
    this.cartService.updateQuantity(item.id, item.quantity + delta);
  }

  remove(id: string) {
    this.cartService.removeFromCart(id);
    this.toastService.show('Item removed from cart', 'info');
  }

  confirmOrder() {
    const items = this.cartItems();
    const user = this.userService.currentUser();

    if (items.length === 0 || !user) return;

    this.isProcessing.set(true);
    this.toastService.show('Processing your payment...', 'info');

    // 1. Prepare parallel stock updates
    const stockUpdates = items.map(item => {
      const updatedProduct = { 
        id: item.id, 
        title: item.title, 
        price: item.price, 
        thumbnail: item.thumbnail,
        stock: item.stock - item.quantity 
      };
      return this.productService.updateProductStock(item.id, updatedProduct);
    });

    // 2. Execute all updates then create order
    forkJoin(stockUpdates).subscribe({
      next: () => {
        const orderId = 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const newOrder = {
          id: orderId,
          userId: user.id,
          date: new Date().toISOString().split('T')[0],
          totalAmount: this.totalPrice(),
          status: 'Delivered',
          items: items.map(i => ({
            productId: i.id,
            title: i.title,
            price: i.price,
            quantity: i.quantity
          }))
        };

        this.http.post('http://localhost:3000/orders', newOrder).subscribe({
          next: () => {
            this.cartService.clearCart();
            this.toastService.show('Great news! Your order is on its way.', 'success');
            this.router.navigate(['/order-success'], { queryParams: { orderId } });
          },
          error: () => {
            this.toastService.show('Stock updated but order record failed.', 'warning');
            this.isProcessing.set(false);
          }
        });
      },
      error: () => {
        this.toastService.show('One or more items are no longer available.', 'error');
        this.isProcessing.set(false);
      }
    });
  }
}

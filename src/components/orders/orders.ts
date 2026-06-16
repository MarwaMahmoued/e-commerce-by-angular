import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="orders-container">
      <header class="page-header">
        <h1>My Purchase History</h1>
        <p>Manage and track your premium orders from SkyStore.</p>
      </header>

      <div class="table-wrapper box-shadow">
        <table class="premium-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Products</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            @for (order of orders(); track order.id) {
              <tr>
                <td class="font-bold">#{{ order.id }}</td>
                <td>{{ order.date | date:'mediumDate' }}</td>
                <td>
                  <ul class="product-list">
                    @for (item of order.items; track item.productId) {
                      <li>{{ item.title }} (x{{ item.quantity }})</li>
                    }
                  </ul>
                </td>
                <td class="amount">\${{ order.totalAmount }}</td>
                <td>
                  <span class="status-badge" [class]="order.status.toLowerCase()">
                    {{ order.status }}
                  </span>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="5" class="empty-state">No orders found. Start shopping!</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .orders-container {
      padding: 3rem 5%;
      background: #fdfdfd;
      min-height: 90vh;
    }

    .page-header {
      margin-bottom: 2.5rem;
    }

    .page-header h1 {
      font-size: 2.2rem;
      color: #0f172a;
      font-weight: 700;
    }

    .page-header p {
      color: #64748b;
    }

    .table-wrapper {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }

    .premium-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    .premium-table th {
      background: #1e293b;
      color: white;
      padding: 1.25rem;
      font-weight: 500;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.05em;
    }

    .premium-table td {
      padding: 1.25rem;
      border-bottom: 1px solid #f1f5f9;
      color: #334155;
    }

    .amount {
      font-weight: 600;
      color: #0f172a;
    }

    .status-badge {
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .status-badge.delivered { background: #dcfce7; color: #166534; }
    .status-badge.pending { background: #fef9c3; color: #854d0e; }
    .status-badge.shipped { background: #dbeafe; color: #1e40af; }

    .product-list {
      margin: 0;
      padding-left: 1rem;
      font-size: 0.9rem;
      color: #64748b;
    }

    .empty-state {
      text-align: center;
      padding: 4rem !important;
      color: #94a3b8;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersComponent implements OnInit {
  private http = inject(HttpClient);
  private userService = inject(UserService);
  
  orders = signal<any[]>([]);

  ngOnInit() {
    const user = this.userService.currentUser();
    if (user) {
      this.http.get<any[]>(`http://localhost:3000/orders?userId=${user.id}`)
        .subscribe(data => this.orders.set(data));
    }
  }
}

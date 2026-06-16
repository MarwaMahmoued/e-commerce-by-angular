import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-container">
      <header class="dashboard-header">
        <div class="header-text">
          <h1>Product Inventory Control</h1>
          <p>Manage SkyStore's premium catalog with full CRUD capability.</p>
        </div>
        <button class="add-btn" routerLink="/products/add">
          <span class="plus">＋</span> Add New Product
        </button>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <span class="label">Total Products</span>
          <span class="value">{{ products().length }}</span>
        </div>
        <div class="stat-card">
          <span class="label">Active Categories</span>
          <span class="value">{{ categories().length }}</span>
        </div>
      </div>

      <div class="table-container box-shadow">
        <table class="dashboard-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Product Details</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (product of products(); track product.id) {
              <tr>
                <td>
                  <img [src]="product.thumbnail" [alt]="product.title" class="product-thumb">
                </td>
                <td>
                  <div class="prd-info">
                    <span class="prd-title">{{ product.title }}</span>
                    <span class="prd-id">ID: {{ product.id }}</span>
                  </div>
                </td>
                <td><span class="category-tag">{{ product.category }}</span></td>
                <td class="font-bold">\${{ product.price }}</td>
                <td>
                  <span class="stock-pill" [class.low-stock]="product.stock < 5">
                    {{ product.stock }} in stock
                  </span>
                </td>
                <td>
                  <div class="action-group">
                    <button class="edit-btn" [routerLink]="['/products/edit', product.id]">Edit</button>
                    <button class="delete-btn" (click)="deleteProduct(product.id)">Delete</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-container { padding: 3rem 5%; background: #f8fafc; min-height: 100vh; }
    
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
    }

    .header-text h1 { font-size: 2rem; color: #0f172a; font-weight: 800; margin-bottom: 0.5rem; }
    .header-text p { color: #64748b; }

    .add-btn {
      padding: 0.8rem 1.5rem;
      background: #0f172a;
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: background 0.2s;
    }

    .add-btn:hover { background: #1e293b; }

    .stats-grid {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }

    .stat-card {
      background: white;
      padding: 1.5rem 2rem;
      border-radius: 16px;
      flex: 1;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
    }

    .stat-card .label { font-size: 0.85rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-card .value { font-size: 2rem; font-weight: 800; color: #0f172a; }

    .table-container { background: white; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }

    .dashboard-table { width: 100%; border-collapse: collapse; text-align: left; }
    .dashboard-table th { background: #f1f5f9; padding: 1.25rem; font-size: 0.8rem; text-transform: uppercase; color: #475569; border-bottom: 1px solid #e2e8f0; }
    .dashboard-table td { padding: 1.25rem; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }

    .product-thumb { width: 50px; height: 50px; border-radius: 8px; object-fit: cover; }
    .prd-info { display: flex; flex-direction: column; }
    .prd-title { font-weight: 600; color: #1e293b; }
    .prd-id { font-size: 0.75rem; color: #94a3b8; }

    .category-tag { background: #f1f5f9; padding: 0.25rem 0.75rem; border-radius: 6px; font-size: 0.8rem; color: #475569; }

    .stock-pill { padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.8rem; background: #dcfce7; color: #166534; }
    .stock-pill.low-stock { background: #fee2e2; color: #991b1b; }

    .action-group { display: flex; gap: 0.75rem; }
    .edit-btn, .delete-btn { padding: 0.4rem 1rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; cursor: pointer; border: none; }
    
    .edit-btn { background: #e2e8f0; color: #1e293b; }
    .edit-btn:hover { background: #cbd5e1; }

    .delete-btn { background: #fee2e2; color: #991b1b; }
    .delete-btn:hover { background: #fecaca; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboardComponent implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);

  products = signal<any[]>([]);
  categories = signal<string[]>([]);

  ngOnInit() {
    this.refreshProducts();
  }

  refreshProducts() {
    this.http.get<any[]>('http://localhost:3000/products').subscribe(data => {
      this.products.set(data);
      const uniqueCats = [...new Set(data.map(p => p.category))];
      this.categories.set(uniqueCats);
    });
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this premium product?')) {
      this.http.delete(`http://localhost:3000/products/${id}`).subscribe(() => {
        this.products.update(prev => prev.filter(p => p.id !== id));
      });
    }
  }
}

import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="success-container">
      <div class="success-card box-shadow">
        <div class="success-icon animate-check">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Your premium selection is being prepared for shipment.</p>
        
        <div class="order-info">
          <span class="label">Order Number:</span>
          <span class="value">#{{ orderId }}</span>
        </div>

        <button class="btn-continue" routerLink="/products">Continue Shopping</button>
      </div>
    </div>
  `,
  styles: [`
    .success-container {
      padding: 5rem 2rem;
      background: #f8fafc;
      min-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .success-card {
      background: white;
      padding: 3rem;
      border-radius: 20px;
      text-align: center;
      max-width: 500px;
      width: 100%;
    }

    .success-icon {
      width: 80px;
      height: 80px;
      background: #10b981;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      margin: 0 auto 2rem;
    }

    .animate-check {
      animation: popScale 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    }

    h1 { color: #0f172a; font-size: 2rem; margin-bottom: 0.5rem; }
    p { color: #64748b; margin-bottom: 2rem; }

    .order-info {
      background: #f1f5f9;
      padding: 1rem;
      border-radius: 12px;
      margin-bottom: 2.5rem;
      display: flex;
      justify-content: center;
      gap: 10px;
    }

    .order-info .label { color: #475569; font-weight: 500; }
    .order-info .value { color: #0f172a; font-weight: 700; }

    .btn-continue {
      padding: 1rem 2rem;
      background: #0f172a;
      color: white;
      border: none;
      border-radius: 12px;
      font-weight: 700;
      width: 100%;
      cursor: pointer;
      transition: background 0.2s;
    }

    .btn-continue:hover { background: #1e293b; }

    @keyframes popScale {
      0% { transform: scale(0); }
      100% { transform: scale(1); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  orderId: string = '';

  ngOnInit() {
    this.orderId = this.route.snapshot.queryParamMap.get('orderId') || 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
}

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="hero-section">
      <div class="overlay"></div>
      <div class="hero-content">
        <h1 class="hero-title animate-fade-in">
          Professional Commerce For Your <br>
          <span class="highlight">Modern Digital Lifestyle</span>
        </h1>
        <p class="hero-subtitle animate-slide-up">
          Experience the pinnacle of curated shopping with SkyStore. 
          Uncompromising quality for those who demand the best.
        </p>
        <div class="hero-actions animate-bounce-in">
          <a routerLink="/products" class="btn-primary">Explore Products</a>
          <a routerLink="/signup" class="btn-secondary">Join Now</a>
        </div>
      </div>
    </div>

    <section class="features">
      <div class="feature-card">
        <div class="icon">✨</div>
        <h3>Premium Selection</h3>
        <p>Only the finest products reach our catalog.</p>
      </div>
      <div class="feature-card">
        <div class="icon">🚀</div>
        <h3>Fast Delivery</h3>
        <p>Global shipping that keeps up with your pace.</p>
      </div>
      <div class="feature-card">
        <div class="icon">🛡️</div>
        <h3>Secure Checkout</h3>
        <p>State of the art security for every transaction.</p>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      position: relative;
      height: 80vh;
      width: 100%;
      background: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920') no-repeat center center/cover;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      text-align: center;
      overflow: hidden;
    }

    .overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.4) 100%);
    }

    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 900px;
      padding: 0 2rem;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      letter-spacing: -2px;
    }

    .highlight {
      background: linear-gradient(to right, #38bdf8, #818cf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 1.5rem;
      color: #cbd5e1;
      margin-bottom: 2.5rem;
      font-weight: 300;
    }

    .hero-actions {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
    }

    .btn-primary {
      padding: 1rem 2.5rem;
      background: #38bdf8;
      color: #0f172a;
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 10px 15px -3px rgba(56, 189, 248, 0.4);
    }

    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 20px 25px -5px rgba(56, 189, 248, 0.4);
      background: #7dd3fc;
    }

    .btn-secondary {
      padding: 1rem 2.5rem;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 50px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-3px);
    }

    .features {
      display: flex;
      justify-content: space-around;
      padding: 5rem 2rem;
      background: #f8fafc;
      gap: 2rem;
    }

    .feature-card {
      background: white;
      padding: 2.5rem;
      border-radius: 20px;
      text-align: center;
      flex: 1;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-10px);
    }

    .feature-card .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      font-size: 1.5rem;
      color: #0f172a;
      margin-bottom: 0.5rem;
    }

    .feature-card p {
      color: #64748b;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .animate-fade-in { animation: fadeIn 1s ease-out; }

    @media (max-width: 768px) {
      .hero-title { font-size: 2.5rem; }
      .features { flex-direction: column; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {}

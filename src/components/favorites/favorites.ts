import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../../services/user.service';
import { catchError, forkJoin, map, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="favorites-container">
      <header class="page-header">
        <h1>Your Curated Collection</h1>
        <p>Premium items you've bookmarked for later.</p>
      </header>

      <div class="favorites-grid">
        @for (product of favoriteProducts(); track product.id) {
          <div class="fav-card box-shadow">
            <div class="card-img" [style.background-image]="'url(' + product.thumbnail + ')'">
              <button class="remove-btn" (click)="removeFavorite(product.favId)">✕</button>
            </div>
            <div class="card-info">
              <h3>{{ product.title }}</h3>
              <p class="category">{{ product.category }}</p>
              <div class="card-footer">
                <span class="price">\${{ product.price }}</span>
                <button class="buy-btn">View Item</button>
              </div>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <div class="empty-icon">❤️</div>
            <h3>Your collection is empty</h3>
            <p>Explore our products and Heart your favorites!</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .favorites-container {
      padding: 3rem 5%;
      background: #fafafa;
      min-height: 90vh;
    }

    .page-header { margin-bottom: 3rem; }
    .page-header h1 { font-size: 2.2rem; color: #1e293b; font-weight: 800; }
    .page-header p { color: #64748b; }

    .favorites-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }

    .fav-card {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      transition: transform 0.3s ease;
      position: relative;
    }

    .fav-card:hover { transform: translateY(-8px); }

    .card-img {
      height: 200px;
      background-size: cover;
      background-position: center;
      position: relative;
    }

    .remove-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: bold;
      color: #ef4444;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .remove-btn:hover { background: #fee2e2; }

    .card-info { padding: 1.5rem; }
    .card-info h3 { font-size: 1.1rem; color: #0f172a; margin-bottom: 0.25rem; }
    .category { font-size: 0.85rem; color: #94a3b8; text-transform: uppercase; margin-bottom: 1rem; }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .price { font-size: 1.2rem; font-weight: 700; color: #1e293b; }

    .buy-btn {
      padding: 0.5rem 1rem;
      background: #0f172a;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 0.9rem;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .buy-btn:hover { opacity: 0.9; }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 5rem;
      background: white;
      border-radius: 20px;
      border: 2px dashed #e2e8f0;
    }

    .empty-icon { font-size: 4rem; margin-bottom: 1rem; }
    .empty-state h3 { color: #1e293b; margin-bottom: 0.5rem; }
    .empty-state p { color: #64748b; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FavoritesComponent implements OnInit {
  private http = inject(HttpClient);
  private userService = inject(UserService);

  favoriteProducts = signal<any[]>([]);

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    const user = this.userService.currentUser();
    if (!user) return;

    this.http.get<any[]>(`http://localhost:3000/favorites?userId=${user.id}`).pipe(
      switchMap(favs => {
        if (favs.length === 0) return of([]);
        const obs = favs.map(f => 
          this.http.get<any>(`http://localhost:3000/products/${f.productId}`).pipe(
            map(p => ({ ...p, favId: f.id })),
            catchError(() => of(null))
          )
        );
        return forkJoin(obs);
      })
    ).subscribe(data => {
      this.favoriteProducts.set(data.filter(p => p !== null));
    });
  }

  removeFavorite(favId: string) {
    this.http.delete(`http://localhost:3000/favorites/${favId}`).subscribe(() => {
      this.favoriteProducts.update(prev => prev.filter(p => p.favId !== favId));
    });
  }
}

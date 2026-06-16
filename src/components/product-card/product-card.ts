import { Component, Input, Output, EventEmitter, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { SummaryPipe } from '../../pipes/summary-pipe';
import { ZoomDirective } from '../../directive/zoom';
import { ButtonComponent } from '../button/button';
import { RouterLink, Router } from '@angular/router'; 
import { UserService } from '../../services/user.service';
import { ToastService } from '../../services/toast.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [FormsModule, CommonModule, SummaryPipe, ZoomDirective, ButtonComponent, RouterLink], 
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCardComponent implements OnInit {
  @Input() product: any;
  @Output() onBuy = new EventEmitter<number>(); 
  @Output() onDelete = new EventEmitter<number>(); 
  
  isExpanded: boolean = false; 
  isFavorite = signal<boolean>(false);
  favId = signal<string | null>(null);

  private userService = inject(UserService);
  private router = inject(Router);

  isAdmin = this.userService.isAdmin;

  ngOnInit() {
    this.checkIfFavorite();
  }

  checkIfFavorite() {
    const user = this.userService.currentUser();
    if (user) {
      this.userService.getFavorites(user.id).subscribe(favs => {
        const found = favs.find(f => f.productId === this.product.id);
        if (found) {
          this.isFavorite.set(true);
          this.favId.set(found.id);
        }
      });
    }
  }

  toggleFavorite() {
    const user = this.userService.currentUser();
    if (!user) {
      this.toastService.show('Please login to add favorites!', 'warning');
      return;
    }

    if (this.isFavorite()) {
      this.userService.removeFavorite(this.favId()!).subscribe(() => {
        this.isFavorite.set(false);
        this.favId.set(null);
      });
    } else {
      this.userService.addFavorite(user.id, this.product.id).subscribe(res => {
        this.isFavorite.set(true);
        this.favId.set(res.id);
      });
    }
  }

  toggleDescription() {
    this.isExpanded = !this.isExpanded;
  }

  increaseQuantity() {
    if (this.product.quantity === undefined || this.product.quantity === null || isNaN(this.product.quantity)) {
      this.product.quantity = 0;
    }
    if (this.product.quantity < this.product.stock) {
      this.product.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.product.quantity === undefined || this.product.quantity === null || isNaN(this.product.quantity)) {
      this.product.quantity = 0;
    }
    if (this.product.quantity > 0) {
      this.product.quantity--;
    }
  }

  private toastService = inject(ToastService);

  private cartService = inject(CartService);

  addToCart() {
    if (this.product.quantity > 0) {
      this.cartService.addToCart(this.product, this.product.quantity);
      this.toastService.show(`${this.product.quantity}x ${this.product.title} added to cart! 🛒`, 'success');
      this.product.quantity = 0; 
    } else {
      this.toastService.show('Please select a quantity first!', 'warning');
    }
  }
  navigateToEdit() {
    this.router.navigate([`/products/edit`, this.product.id]);
  }

 
  deleteProduct() {
    if (confirm(`Are you sure you want to delete ${this.product.title}?`)) {
      this.onDelete.emit(Number(this.product.id));
    }
  }
}
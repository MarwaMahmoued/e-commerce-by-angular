import { Component, OnInit, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../product-card/product-card';
import { StaticData } from '../../services/product'; 
import { UserService } from '../../services/user.service';
import { HttpClient } from '@angular/common/http';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush, 
})
export class ProductList implements OnInit {
  
  selectedCategory = signal<string>('all');
  sortBy = signal<string>('');
  totalPrice = signal<number>(0);
  products = signal<any[]>([]); 

  private productService = inject(StaticData);
  private userService = inject(UserService);
  private http = inject(HttpClient);
  private toastService = inject(ToastService);

  ngOnInit(): void {
    this.productService.getAllPrds().subscribe({
      next: (data: any[]) => {
        this.products.set(data); 
      },
      error: (err: any) => console.error('Error fetching products:', err)
    });
  }

  onProductBought(product: any, quantity: number) {
    const qtyToBuy = Number(quantity) || 1; 

    if (product.stock >= qtyToBuy) {
      const updatedProduct = { ...product, stock: product.stock - qtyToBuy };

      this.productService.updateProductStock(product.id, updatedProduct).subscribe({
        next: () => {
          this.products.update(allProducts => 
            allProducts.map(p => p.id === product.id ? { ...p, stock: updatedProduct.stock } : p)
          );
          this.totalPrice.update(currentTotal => currentTotal + (product.price * qtyToBuy));
          this.toastService.show(`Success! Purchased ${qtyToBuy} units.`, 'success');
        },
        error: (err) => this.toastService.show("Failed to update stock.", 'error')
      });
    } else {
      this.toastService.show(`Sorry, only ${product.stock} units left!`, 'warning');
    }
  }

  onProductDeleted(id: number) {
    this.productService.deletePrdByid(id).subscribe({
      next: () => {
        this.products.update(allProducts => allProducts.filter(p => p.id !== id));
        this.toastService.show('Product deleted successfully.', 'success');
      },
      error: (err) => this.toastService.show('Failed to delete product.', 'error')
    });
  }

  filteredProducts = computed(() => {
    let result = [...this.products()];
    const category = this.selectedCategory(); 
    const sortType = this.sortBy();

    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    if (sortType === 'lowPrice') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === 'highStock') {
      result.sort((a, b) => b.stock - a.stock);
    }

    return result;
  });
}
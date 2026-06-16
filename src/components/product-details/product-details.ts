import { Component, OnInit, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StaticData } from '../../services/product'; 
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailsComponent implements OnInit {
  product = signal<any>(null);
  
  private route = inject(ActivatedRoute);
  private productService = inject(StaticData);
  private userService = inject(UserService);

  isAdmin = this.userService.isAdmin;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id'); 
    if (id) {
      this.productService.getPrdByid(id).subscribe({
        next: (data) => {
          this.product.set(data);
          console.log('Product details loaded successfully! 🎉', data);
        },
        error: (err) => console.error('Error fetching product details:', err)
      });
    }
  }
}
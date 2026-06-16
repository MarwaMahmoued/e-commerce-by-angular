import { Component, OnInit, ChangeDetectionStrategy, inject, signal, ChangeDetectorRef } from '@angular/core'; 
import { ActivatedRoute, Router } from '@angular/router';
import { StaticData } from '../../services/product'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-submit-product',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './submit-product.html',
  styleUrl: './submit-product.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SubmitProductComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(StaticData);
  private toastService = inject(ToastService);
  private cdr = inject(ChangeDetectorRef);

  prdId: string | null = null;
  prd: any = { title: '', price: null, category: '', thumbnail: '', stock: null, description: '' };
  isEditMode: boolean = false; 

  ngOnInit(): void {
    this.prdId = this.route.snapshot.paramMap.get('id');
    
    if (this.prdId) {
      this.isEditMode = true; 
      this.productService.getPrdByid(this.prdId).subscribe({
        next: (data: any) => {
          this.prd = data;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          this.toastService.show('Failed to load product data.', 'error');
          console.error(err);
        }
      });
    } else {
      this.isEditMode = false; 
    }
  }

  submitForm() {
    if (this.isEditMode && this.prdId) {
      this.productService.editPrd(this.prdId, this.prd).subscribe({
        next: () => {
          this.toastService.show('Product updated successfully! ✨', 'success');
          this.router.navigate(['/products']);
        },
        error: (err: any) => this.toastService.show('Failed to update product.', 'error')
      });
    } else {
      this.productService.createPrd(this.prd).subscribe({
        next: () => {
          this.toastService.show('New product added to catalog! 🚀', 'success');
          this.router.navigate(['/products']);
        },
        error: (err: any) => this.toastService.show('Failed to add product.', 'error')
      });
    }
  }
}
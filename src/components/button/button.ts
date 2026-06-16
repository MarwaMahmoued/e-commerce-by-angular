import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-button', 
  standalone: true,
  imports: [],
  template: `
    <button (click)="onClick()" class="buy-btn">
      {{ label }}
    </button>
  `,
  styles: [`
    .buy-btn {
      width: 100%;
      padding: 10px;
      background-color: #0f172a;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }
    .buy-btn:hover {
      background-color: #1e293b;
      transform: translateY(-1px);
    }
  `]
})
export class ButtonComponent {
  @Input() label: string = 'Buy Now';
  @Output() btnClick = new EventEmitter<void>();

  onClick() {
    this.btnClick.emit(); 
  }
}